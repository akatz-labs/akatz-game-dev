const root = document.documentElement;
const portable = root.dataset.mode === 'portable' || location.protocol === 'file:';
const zip = document.querySelector('.download');
const request = document.querySelector('#request');
const notice = document.querySelector('#notice');
const source = portable ? 'the akatz-game-dev folder from the ZIP I attached' :
    'the akatz-game-dev folder from ' + zip.href + ' (verify ZIP SHA-256 ' + checksum + ')';
request.textContent = 'Install ' + source + ' in your local skills directory. Inspect the files first. Preserve existing edits and copy the entire folder including references. Verify SKILL.md and open the jump timing guide. Tell me where you installed it and how to invoke it. Leave external services disconnected.';
if (portable) {
    document.querySelector('#how').textContent = 'Download the ZIP at the top, attach it to your coding agent and paste this request.';
    document.querySelector('#install span').textContent = 'Install from ZIP';
}
let hideNotice;
async function copy(element, text = element.textContent) {
    clearTimeout(hideNotice);
    try {
        await navigator.clipboard.writeText(text);
        notice.textContent = 'Prompt copied';
    } catch {
        element.scrollIntoView({block: 'center'});
        const range = document.createRange();
        range.selectNodeContents(element);
        const selection = getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        notice.textContent = 'Select Copy to copy the highlighted prompt';
    }
    hideNotice = setTimeout(() => { notice.textContent = ''; }, 3000);
}
document.querySelector('#install').onclick = () => {
    if (portable) {
        location.hash = 'setup';
    } else {
        copy(request);
    }
};
document.querySelector('#copy').onclick = () => copy(request);
for (const button of document.querySelectorAll('.example')) {
    button.onclick = () => copy(button.previousElementSibling, 'Use $akatz-game-dev. ' + button.previousElementSibling.textContent);
}
const observer = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
        if (!isIntersecting) continue;
        target.src = target.dataset.src;
        observer.unobserve(target);
    }
}, {rootMargin: '0px'});
for (const img of document.images) {
    if (img.dataset.src) observer.observe(img);
    img.onerror = () => { img.hidden = true;
        if (img.closest('.enlarge')) {
            const button = img.closest('.enlarge');
            button.disabled = true;
            button.textContent = 'Image unavailable';
        } };
}
function reveal() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target) return;
    for (let node = target; node; node = node.parentElement) {
        if (node.matches('details')) node.open = true;
    }
    if (target.matches('article')) target.querySelector('details').open = true;
    target.scrollIntoView();
}
window.addEventListener('hashchange', reveal);
reveal();

const dialog = document.querySelector('dialog');
const full = document.querySelector('#full');
const credit = document.querySelector('#credit');
for (const button of document.querySelectorAll('.enlarge')) {
    button.onclick = () => {
        const image = button.querySelector('img');
        const link = button.parentElement.querySelector('a');
        full.src = image.currentSrc || image.dataset.src || image.src;
        full.alt = image.alt;
        credit.href = link.href;
        credit.textContent = link.textContent;
        dialog.showModal();
    };
}
