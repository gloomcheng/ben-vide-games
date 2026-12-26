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

  // Shrink the board until everything fits on one screen. The games still see
  // its original size, so their sums do not change.
  const fit = () => {
    game.style.transform = game.style.margin = '';
    const width = game.offsetWidth;
    const height = game.offsetHeight;
    const last = [...document.body.children].filter((el) => el.tagName !== 'SCRIPT' && getComputedStyle(el).position !== 'fixed').pop();
    const others = last.getBoundingClientRect().bottom + scrollY + parseFloat(getComputedStyle(document.body).paddingBottom) + 4 - height;
    // Not innerWidth: a phone zooms out to show a too-wide board, and that grows it.
    const { clientWidth, clientHeight } = document.documentElement;
    const scale = Math.min(1, (clientWidth - 16) / width, Math.max(0.4, (clientHeight - others) / height));
    game.style.transform = `scale(${scale})`;
    const side = (width * (scale - 1)) / 2;
    game.style.margin = `0 ${side}px ${height * (scale - 1)}px`;
  };
  addEventListener('resize', fit);
  addEventListener('load', fit);
  fit();
})();
