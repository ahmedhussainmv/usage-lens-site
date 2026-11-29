(() => {
  const viewer = document.querySelector('#screenshot-viewer');
  const links = Array.from(document.querySelectorAll('[data-screenshot]'));
  if (!viewer || typeof viewer.showModal !== 'function' || links.length === 0) return;

  const image = viewer.querySelector('#viewer-image');
  const picture = viewer.querySelector('#viewer-picture');
  const title = viewer.querySelector('#viewer-title');
  const position = viewer.querySelector('#viewer-position');
  const close = viewer.querySelector('[data-viewer-close]');
  let activeIndex = 0;
  let returnFocus = null;

  function show(index) {
    activeIndex = (index + links.length) % links.length;
    const link = links[activeIndex];
    const thumbnail = link.querySelector('img');
    const sources = Array.from(link.querySelectorAll('picture source'), source => source.cloneNode(true));
    picture.replaceChildren(...sources, image);
    image.src = thumbnail.src;
    image.alt = thumbnail.alt;
    title.textContent = link.dataset.screenshot;
    position.textContent = `${activeIndex + 1} of ${links.length}`;
  }

  links.forEach((link, index) => {
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      returnFocus = link;
      show(index);
      viewer.showModal();
      close.focus();
    });
  });

  viewer.querySelector('[data-viewer-previous]').addEventListener('click', () => show(activeIndex - 1));
  viewer.querySelector('[data-viewer-next]').addEventListener('click', () => show(activeIndex + 1));
  close.addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); show(activeIndex - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); show(activeIndex + 1); }
  });
  viewer.addEventListener('close', () => { if (returnFocus) returnFocus.focus({ preventScroll: true }); });
})();
