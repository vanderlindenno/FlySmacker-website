// A few flies on the top of the page. Tap one and see what happens.
(function () {
  var hero = document.getElementById('hero'), dare = document.getElementById('dare');
  var kinds = ['housefly', 'bluebottle', 'greenbottle'];
  var lines = ['One down.', 'Two. They saw that.', 'Three. You are good at this.', 'Four. Now imagine 41.', 'Five! Save some for the game.'];
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var flies = [], squashed = 0, seen = true, last = 0;

  function rnd(a, b) { return a + Math.random() * (b - a); }

  function place(f, first) {
    var w = hero.clientWidth, h = hero.clientHeight;
    f.size = f.el.offsetWidth;
    if (first) {
      f.x = rnd(w < 760 ? .1 : .5, .92) * w; f.y = rnd(w < 760 ? .5 : .2, .9) * h; f.dir = rnd(0, 6.28);
    } else {
      var left = Math.random() < .5;
      f.x = left ? -f.size : w + f.size; f.y = rnd(.2, .85) * h; f.dir = left ? rnd(-.5, .5) : Math.PI + rnd(-.5, .5);
    }
    f.turn = 0; f.speed = rnd(60, 110); f.wait = 0; f.step = 0; f.next = rnd(.6, 2.4);
  }

  function draw(f) {
    f.el.style.transform = 'translate(' + (f.x - f.size / 2) + 'px,' + (f.y - f.size / 2) + 'px) rotate(' + (f.dir + Math.PI / 2) + 'rad)';
    f.el.style.backgroundPositionX = (Math.floor(f.step) % 4) * 100 / 3 + '%';
  }

  function add(i) {
    var f = { el: document.createElement('div') };
    f.el.className = 'fly';
    f.el.setAttribute('aria-hidden', 'true');
    f.el.style.backgroundImage = 'url(img/walk-' + kinds[i % 3] + '.webp)';
    f.kind = i % 3;
    hero.appendChild(f.el);
    f.el.addEventListener('pointerdown', function (e) { e.preventDefault(); squash(f); });
    place(f, true); draw(f); flies.push(f);
  }

  function squash(f) {
    if (f.dead) return;
    f.dead = true; f.el.style.display = 'none';
    var s = new Image();
    s.className = 'splat'; s.alt = ''; s.src = 'img/splat-' + (f.kind + 1) + '.webp';
    hero.appendChild(s);
    s.style.left = f.x - s.offsetWidth / 2 + 'px'; s.style.top = f.y - s.offsetHeight / 2 + 'px';
    s.style.rotate = rnd(0, 360) + 'deg';
    setTimeout(function () { s.remove(); }, 4000);
    if (navigator.vibrate) navigator.vibrate(25);
    squashed++;
    dare.textContent = lines[squashed - 1] || squashed + ' flies. You need the game.';
    setTimeout(function () { f.dead = false; f.el.style.display = ''; place(f, calm); draw(f); }, rnd(1500, 3500));
  }

  function tick(t) {
    var dt = Math.min(.05, (t - last) / 1000); last = t;
    if (!seen) return;
    var w = hero.clientWidth, h = hero.clientHeight;
    flies.forEach(function (f) {
      if (f.dead) return;
      f.next -= dt;
      if (f.next < 0) {               // walk, stop, look around, walk on
        if (f.wait) { f.wait = 0; f.turn = rnd(-1.6, 1.6); f.speed = rnd(60, 130); f.next = rnd(.7, 2.6); }
        else { f.wait = 1; f.next = rnd(.4, 1.8); }
      }
      if (!f.wait) {
        f.dir += f.turn * dt;
        f.x += Math.cos(f.dir) * f.speed * dt; f.y += Math.sin(f.dir) * f.speed * dt;
        f.step += f.speed * dt / 9;
      }
      if (f.x < -f.size * 1.5 || f.x > w + f.size * 1.5 || f.y < -f.size * 1.5 || f.y > h + f.size * 1.5) place(f, false);
      draw(f);
    });
    requestAnimationFrame(tick);
  }

  dare.hidden = false;
  for (var i = 0; i < (innerWidth < 760 ? 3 : 5); i++) add(i);
  if (calm) return;
  new IntersectionObserver(function (e) {
    var on = e[0].isIntersecting;
    if (on && !seen) { seen = true; last = performance.now(); requestAnimationFrame(tick); }
    seen = on;
  }).observe(hero);
  last = performance.now(); requestAnimationFrame(tick);
})();
