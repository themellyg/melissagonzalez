// Homepage carousel: rotate every 6 seconds, with manual controls.
const carousel = document.querySelector('.carousel');
if (carousel) {
    const slides = [...carousel.querySelectorAll('.slide')];
    const dots = carousel.querySelector('.dots');
    const pause = carousel.querySelector('[data-pause]');
    let index = 0;
    let paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let hovered = false;
    let focused = false;
    slides.forEach((slide, i) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = i + 1;
        button.setAttribute('aria-label', `Show project ${i + 1}`);
        button.addEventListener('click', () => show(i));
        dots.append(button);
    });
    function show(i) {
        index = (i + slides.length) % slides.length;
        slides.forEach((slide, n) => { slide.hidden = n !== index; });
        [...dots.children].forEach((dot, n) => dot.setAttribute('aria-current', String(n === index)));
    }
    function updatePause() { pause.textContent = paused ? 'Play' : 'Pause'; }
    carousel.querySelector('[data-prev]').addEventListener('click', () => show(index - 1));
    carousel.querySelector('[data-next]').addEventListener('click', () => show(index + 1));
    pause.addEventListener('click', () => { paused = !paused; updatePause(); });
    carousel.addEventListener('mouseenter', () => { hovered = true; });
    carousel.addEventListener('mouseleave', () => { hovered = false; });
    carousel.addEventListener('focusin', () => { focused = true; });
    carousel.addEventListener('focusout', e => { if (!carousel.contains(e.relatedTarget)) focused = false; });
    carousel.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); show(index + (e.key === 'ArrowRight' ? 1 : -1)); }
    });
    show(0);
    updatePause();
    setInterval(() => { if (!paused && !hovered && !focused && !document.hidden) show(index + 1); }, 6000);
}
// Video embeds: replace REPLACE_ME in an HTML page with an actual YouTube ID.
// Only valid 11-character IDs create an iframe; missing videos show a placeholder.
document.querySelectorAll('.video-slot').forEach(slot => {
    const id = slot.dataset.videoId;
    if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return;
    const title = slot.dataset.videoTitle || 'Project demonstration';
    const label = document.createElement('strong');
    label.textContent = title;
    const frame = document.createElement('iframe');
    frame.src = `https://www.youtube-nocookie.com/embed/${id}`;
    frame.title = title;
    frame.loading = 'lazy';
    frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    frame.allowFullscreen = true;
    const link = document.createElement('a');
    link.href = `https://www.youtube.com/watch?v=${id}`;
    link.textContent = 'Watch on YouTube';
    link.target = '_blank';
    link.rel = 'noopener';
    slot.replaceChildren(label, frame, link);
});
