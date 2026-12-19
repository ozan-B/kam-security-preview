document.querySelectorAll('.medium-picture img').forEach(img => {
  const fallback = () => {
    img.hidden = true;
    img.nextElementSibling.hidden = false;
  };
  img.addEventListener('error', fallback);
  if (img.complete && !img.naturalWidth) fallback();
});
document.querySelectorAll('[data-medium-cover]').forEach(img => {
  const fallback = () => {
    if (img.dataset.mediumCover) {
      img.src = img.dataset.mediumCover;
      delete img.dataset.mediumCover;
    }
  };
  img.addEventListener('error', fallback, {once:true});
  if (img.complete && !img.naturalWidth) fallback();
});
