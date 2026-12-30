import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

export const V = T.Vector3
export const metal = (color, metalness = 0.25, roughness = 0.62, extra = {}) =>
  new T.MeshStandardMaterial({ color, metalness, roughness, ...extra })
export const paint = (color) => new T.MeshBasicMaterial({ color })
export function group(parent, x = 0, y = 0, z = 0) {
  const node = new T.Group()
  node.position.set(x, y, z)
  parent.add(node)
  return node
}
export function mesh(parent, geometry, material, x = 0, y = 0, z = 0) {
  const m = new T.Mesh(geometry, material)
  m.position.set(x, y, z)
  m.castShadow = m.receiveShadow = true
  parent.add(m)
  return m
}
export function box(parent, mat, x, y, z, w, h, d, r = 0) {
  const g = r
    ? new RoundedBoxGeometry(w, h, d, 1, r)
    : new T.BoxGeometry(w, h, d)
  if (mat.userData.tile) {
    const uv = g.attributes.uv
    for (let i = 0; i < uv.count; i++) {
      const side = Math.floor(i / 4)
      uv.setXY(
        i,
        (uv.getX(i) * (side < 2 ? d : w)) / mat.userData.tile,
        (uv.getY(i) * (side === 2 || side === 3 ? d : h)) / mat.userData.tile,
      )
    }
  }
  return mesh(parent, g, mat, x, y, z)
}
export function tube(parent, mat, x, y, z, r, length, axis = 'y', sides = 16) {
  const m = mesh(
    parent,
    new T.CylinderGeometry(r, r, length, sides),
    mat,
    x,
    y,
    z,
  )
  if (axis === 'z') m.rotation.x = Math.PI / 2
  if (axis === 'x') m.rotation.z = Math.PI / 2
  return m
}
export function rod(parent, mat, a, b, r, sides = 8) {
  const start = new V(...a),
    end = new V(...b),
    middle = start.clone().lerp(end, 0.5)
  const m = tube(parent, mat, ...middle, r, start.distanceTo(end), 'y', sides)
  m.quaternion.setFromUnitVectors(new V(0, 1, 0), end.sub(start).normalize())
  return m
}
// Combine rigid parts only. Keep articulated groups, loader-owned meshes and hit shapes separate.
export function batch(parent) {
  const buckets = new Map()
  for (const part of [...parent.children]) {
    if (!part.isMesh || part.userData.dynamic) continue
    part.updateMatrix()
    const geometry = part.geometry.index
      ? part.geometry.toNonIndexed()
      : part.geometry.clone()
    geometry.applyMatrix4(part.matrix)
    if (!buckets.has(part.material)) buckets.set(part.material, [])
    buckets.get(part.material).push(geometry)
    parent.remove(part)
  }
  for (const [material, geos] of buckets) {
    const combined = mesh(parent, mergeGeometries(geos), material)
    combined.castShadow = !material.transparent
  }
}
export function label(text, color = '#fff2d5', font = '900 154px sans-serif') {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 192
  const c = canvas.getContext('2d')
  c.fillStyle = color
  c.font = font
  c.textBaseline = 'middle'
  c.textAlign = 'center'
  c.fillText(text, 256, 102, 505)
  let s = 441
  for (let i = 0; i < 2000; i++) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0
    c.clearRect(s % 512, (s >> 12) % 192, 1 + (s % 4), 1 + (s % 3))
  }
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  return metal(0xffffff, 0, 0.85, { map, transparent: true, depthWrite: false })
}
export function decal(parent, mat, x, y, z, w, h, yaw = 0) {
  const m = mesh(parent, new T.PlaneGeometry(w, h), mat, x, y, z)
  m.rotation.y = yaw
  m.castShadow = false
  return m
}
export function radial() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 128
  const c = canvas.getContext('2d'),
    g = c.createRadialGradient(64, 64, 0, 64, 64, 64)
  g.addColorStop(0, 'white')
  g.addColorStop(0.45, '#ffffff66')
  g.addColorStop(1, '#ffffff00')
  c.fillStyle = g
  c.fillRect(0, 0, 128, 128)
  return new T.CanvasTexture(canvas)
}
