(() => {
  const countEl = document.querySelector('[data-counter-value]');
  const buttonEl = document.querySelector('[data-counter-button]');

  if (!countEl || !buttonEl) {
    return;
  }

  let count = 0;

  const render = () => {
    countEl.textContent = String(count);
  };

  buttonEl.addEventListener('click', () => {
    count += 1;
    render();
  });

  render();
})();
