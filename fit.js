// The whole game screen is one picture, scaled to fit whatever it is shown on.
// It sits in a fixed frame, so nothing can ever stick out and scroll the page.
(() => {
  const frame = document.createElement('div');
  const stage = document.createElement('div');
  frame.className = 'screen';
  stage.className = 'fit';
  stage.append(...[...document.body.children].filter((el) => el.tagName !== 'SCRIPT'));
  frame.append(stage);
  document.body.prepend(frame);
  const fit = () => {
    // offsetWidth ignores the scale, so this never has to undo its own work.
    const scale = Math.min(frame.clientWidth / stage.offsetWidth, frame.clientHeight / stage.offsetHeight, 2.2);
    stage.style.transform = `translate(-50%, -50%) scale(${scale})`;
  };
  new ResizeObserver(fit).observe(stage);
  new ResizeObserver(fit).observe(frame);
  fit();
})();
