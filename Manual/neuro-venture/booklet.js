/* The original screenshots stay unchanged; compact previews open an accessible
   image viewer (native modal, Escape, close button, restore keyboard focus). */
(() => {
  if (!('HTMLDialogElement' in window)) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'manual-viewer';
  dialog.setAttribute('aria-label', 'Reference screenshot');
  dialog.innerHTML = '<header><span>REFERENCE VIEW</span><button type="button">Close ×</button></header><div class="viewer-stage"><img alt=""><span class="viewer-ring" aria-hidden="true" hidden></span></div><p></p>';
  document.body.append(dialog);
  const picture = dialog.querySelector('img');
  const caption = dialog.querySelector('p');
  const ring = dialog.querySelector('.viewer-ring');
  let previous = null;
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    }
  });
  dialog.addEventListener('close', () => { if(previous?.isConnected) previous.focus({preventScroll:true}); });
  const sources = document.querySelectorAll('.focus-shot img,.screenshot-card img,.device-step figure img,.widget-card img,.premium-visual img');
  sources.forEach((image) => {
    const button = document.createElement('button');
    button.type='button';
    button.className='image-view-trigger';
    button.setAttribute('aria-label', 'Enlarge: ' + (image.alt || 'Reference screenshot'));
    button.title = 'Enlarge reference image';
    image.before(button);
    button.append(image);
    button.addEventListener('click', () => {
      previous = button;
      picture.src = image.currentSrc || image.src;
      picture.alt = image.alt;
      caption.textContent = image.alt;
      const originalRing = button.closest('.focus-shot')?.querySelector('.tap-ring');
      ring.hidden = !originalRing;
      if (originalRing) {ring.style.left = originalRing.style.left; ring.style.top = originalRing.style.top;}
      dialog.showModal();
      dialog.querySelector('button').focus();
    });
  });
})();
