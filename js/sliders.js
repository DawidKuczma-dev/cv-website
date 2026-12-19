export function initSliders() {
  const containers = document.querySelectorAll('.projects__images');
  const sliderContainers = Array.from(containers).filter(
    (container) =>
      container.querySelector('.projects__second') && container.querySelector('.projects__handle')
  );
  let activeState = null;

  function clampPercent(value) {
    return Math.max(0, Math.min(100, value));
  }

  function setPosPercent(container, handle, percent) {
    const clamped = clampPercent(percent);
    const rounded = Math.round(clamped);
    container.style.setProperty('--pos', `${clamped}%`);
    container.dataset.pos = String(clamped);
    handle.setAttribute('aria-valuenow', String(rounded));
    handle.setAttribute('aria-valuetext', `${rounded}%`);
  }

  function setPosFromClientX(container, handle, clientX) {
    const rect = container.getBoundingClientRect();
    if (!rect.width) return;
    const percent = ((clientX - rect.left) / rect.width) * 100;
    setPosPercent(container, handle, percent);
  }

  function fixHeight(container, firstImg) {
    if (!firstImg || !firstImg.naturalWidth) return;
    const w = container.clientWidth;
    const h = w * (firstImg.naturalHeight / firstImg.naturalWidth);
    container.style.height = `${h}px`;
  }

  function stopDragging() {
    activeState = null;
  }

  sliderContainers.forEach((container) => {
    const firstImg = container.querySelector('.projects__first');
    const handle = container.querySelector('.projects__handle');
    if (!firstImg || !handle) return;

    container.classList.add('projects__images--slider');
    setPosPercent(container, handle, 50);

    if (firstImg.complete) fixHeight(container, firstImg);
    else firstImg.addEventListener('load', () => fixHeight(container, firstImg));

    container.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      activeState = { container, handle };
      setPosFromClientX(container, handle, e.clientX);
      e.preventDefault();
    });

    handle.addEventListener('keydown', (e) => {
      const current = Number(container.dataset.pos ?? 50);
      const step = e.shiftKey ? 10 : 5;
      let next = null;

      switch (e.key) {
        case 'ArrowLeft':
        case 'ArrowDown':
          next = current - step;
          break;
        case 'ArrowRight':
        case 'ArrowUp':
          next = current + step;
          break;
        case 'PageDown':
          next = current - 10;
          break;
        case 'PageUp':
          next = current + 10;
          break;
        case 'Home':
          next = 0;
          break;
        case 'End':
          next = 100;
          break;
        default:
          return;
      }

      e.preventDefault();
      setPosPercent(container, handle, next);
    });
  });

  window.addEventListener('pointermove', (e) => {
    if (!activeState) return;
    setPosFromClientX(activeState.container, activeState.handle, e.clientX);
  });

  window.addEventListener('pointerup', stopDragging);
  window.addEventListener('pointercancel', stopDragging);
  window.addEventListener('blur', stopDragging);

  window.addEventListener('resize', () => {
    sliderContainers.forEach((container) => {
      const firstImg = container.querySelector('.projects__first');
      fixHeight(container, firstImg);
    });
  });
}
