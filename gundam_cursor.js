// Prompt: Have the picture trail the cursor
  const gundam = document.getElementById('gundam');

document.addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'mouse') return;
  gundam.style.transform = `translate(${e.clientX + 20}px, ${e.clientY}px)`;
  gundam.style.display = 'block';
});

  document.documentElement.addEventListener('mouseleave', () => {
    gundam.style.display = 'none';
  });