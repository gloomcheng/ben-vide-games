// Finger controls for phones. The games themselves stay exactly as Ben made them:
// the buttons press the same keys a keyboard would.
(() => {
  if (!matchMedia('(pointer: coarse)').matches) return;
  document.documentElement.classList.add('touch');
  const game = document.querySelector('.game-container');
  const help = document.querySelector('.instructions');
  const press = (type, key, code) => document.dispatchEvent(new KeyboardEvent(type, { key, code }));

  if (document.getElementById('monkey')) {
    const pad = document.createElement('div');
    pad.className = 'pad';
    pad.innerHTML =
      '<button class="left" data-key="ArrowLeft" aria-label="Left"><i class="pix arrow-left"></i></button>' +
      '<button class="right" data-key="ArrowRight" aria-label="Right"><i class="pix arrow-right"></i></button>' +
      '<button class="jump" data-key=" " data-code="Space" aria-label="Jump"><i class="pix arrow-up"></i></button>';
    game.after(pad);
    pad.querySelectorAll('button').forEach((button) => {
      const { key, code = key } = button.dataset;
      button.addEventListener('pointerdown', (event) => {
        event.preventDefault();
        button.setPointerCapture(event.pointerId);
        button.classList.add('held');
        press('keydown', key, code);
      });
      const release = () => {
        if (!button.classList.contains('held')) return;
        button.classList.remove('held');
        press('keyup', key, code);
        // Letting go of one arrow must not stop the other one still held down.
        pad.querySelectorAll('.held:not(.jump)').forEach((other) => press('keydown', other.dataset.key, other.dataset.key));
      };
      ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((type) => button.addEventListener(type, release));
      button.addEventListener('contextmenu', (event) => event.preventDefault());
    });
    help.innerHTML = '<p>Hold the arrows to move, tap up to jump!</p>';
  }

  const basket = document.getElementById('basket');
  if (basket) {
    // The basket follows the finger. basketPosition belongs to script.js.
    const follow = (event) => {
      if (!isPlaying) return;
      const box = game.getBoundingClientRect();
      const x = ((event.clientX - box.left) / box.width) * game.offsetWidth;
      basketPosition = Math.max(25, Math.min(game.offsetWidth - 25, x));
      basket.style.left = basketPosition + 'px';
    };
    game.addEventListener('pointerdown', (event) => {
      game.setPointerCapture(event.pointerId);
      follow(event);
    });
    game.addEventListener('pointermove', follow);
    help.innerHTML = '<p>Slide your finger to move the basket</p>';
  }
})();
