import * as T from 'three'
import { metal } from './model.js'

// Detail is linear data. Each surface shares one tile across all placements.
// A missing enhancement must leave the scan and the range usable.
export async function loadDetail(loader, name) {
  try {
    const texture = await loader.loadAsync('assets/' + name + '.webp')
    texture.wrapS = texture.wrapT = T.RepeatWrapping
    texture.anisotropy = 4
    return texture
  } catch (error) {
    console.warn('Using base material without ' + name, error)
    return null
  }
}

// Keep the original scan and all of Three's PBR lighting. The packed detail
// modulates the palette, roughness and tangent-space slope together.
export function surface(
  art,
  base,
  color,
  tile,
  { detail, period, strength, stripe } = {},
) {
  if (stripe && !detail) return metal(stripe)
  const material = metal(color, 0.04, 0.88, {
    map: art[base],
    normalMap: art[base + '-n'],
  })
  material.userData.tile = tile
  if (!detail) return material

  material.customProgramCacheKey = () => 'mapsynth-detail-v1'
  material.onBeforeCompile = (shader) => {
    shader.uniforms.detailMap = { value: detail }
    shader.uniforms.detailScale = { value: tile / period }
    shader.uniforms.detailStrength = { value: strength }
    shader.uniforms.pigment = { value: new T.Color(stripe || 0) }
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `
        #include <common>
        uniform sampler2D detailMap;
        uniform float detailScale;
        uniform float detailStrength;
        uniform vec3 pigment;
      `,
      )
      .replace(
        '#include <map_fragment>',
        `
        #include <map_fragment>
        vec2 detailUv = vMapUv * detailScale;
        vec4 grain = texture2D(detailMap, detailUv);
        // Broad patches cross the scan's tile edges. Keep the unwrapped UVs
        // so the GPU can choose the correct mip at grazing angles.
        vec2 patchUv = mat2(.071,.043,-.043,.071) * detailUv;
        float patchTone = textureLod(detailMap, patchUv, 3.5).b - .5;
        float relief = grain.b - .5;
        float coverage = step(.001, dot(pigment, vec3(1.))) *
                         smoothstep(-.3, .105, relief + 1.4 * patchTone);
        diffuseColor.rgb = mix(diffuseColor.rgb, pigment, coverage * .86);
        diffuseColor.rgb *= max(.3, 1. + detailStrength * (1.12 * relief + 2.7 * patchTone));
      `,
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `
        #include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, grain.a, detailStrength);
      `,
      )
      .replace(
        '#include <normal_fragment_maps>',
        `
        vec3 baseN = texture2D(normalMap, vNormalMapUv).xyz * 2. - 1.;
        baseN.xy *= normalScale;
        baseN.xy += (grain.rg * 2. - 1.) * detailStrength * baseN.z;
        normal = normalize(tbn * baseN);
      `,
      )
  }
  return material
}

// Shift both layers before batching. UVs remain continuous across the lane
// paint and the ground, while adjacent wall panels start at distinct phases.
export function offsetTile(mesh, x, y) {
  const size = mesh.material.userData.tile
  if (!size) return
  const uv = mesh.geometry.attributes.uv
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, uv.getX(i) + x / size, uv.getY(i) + y / size)
  }
}
