/* 2.5D interactive background for the portfolio.
   Dependency-free: layered CSS 3D transforms (no canvas, no WebGL, no CDN).
   - Three full-screen layers with different base tilts (depth stack)
   - Three floating "panels" at different depths
   - The whole scene tilts in 3D following the mouse
   - Vertical parallax drift while scrolling
   Disabled for prefers-reduced-motion. */

(function () {
  'use strict';

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var container = document.createElement('div');
  container.className = 'bgfx';
  container.setAttribute('aria-hidden', 'true');
  document.body.appendChild(container);

  function makeLayer(cls) {
    var el = document.createElement('div');
    el.className = 'bgfx-layer ' + cls;
    return el;
  }

  function makeCard(cls) {
    var el = document.createElement('div');
    el.className = 'bgfx-card ' + cls;
    return el;
  }

  // cfg: element, base rotation (deg), translateZ (px), scroll parallax speed
  var elements = [
    { el: makeLayer('layer-back'), baseRx: 48, baseRy: -4, z: 0, speed: 0.10 },
    { el: makeLayer('layer-mid'), baseRx: 56, baseRy: 0, z: 0, speed: 0.25 },
    { el: makeLayer('layer-front'), baseRx: 64, baseRy: 4, z: 0, speed: 0.40 },
    { el: makeCard('card-1'), baseRx: 52, baseRy: -6, z: 160, speed: 0.20 },
    { el: makeCard('card-2'), baseRx: 58, baseRy: 2, z: 80, speed: 0.35 },
    { el: makeCard('card-3'), baseRx: 60, baseRy: -2, z: 0, speed: 0.50 }
  ];

  elements.forEach(function (cfg) {
    container.appendChild(cfg.el);
  });

  var scrollY = window.scrollY || 0;
  var targetTiltX = 0;
  var targetTiltY = 0;
  var tiltX = 0;
  var tiltY = 0;

  function applyTransforms() {
    elements.forEach(function (cfg) {
      var transform = 'perspective(1000px) rotateX(' + (cfg.baseRx + tiltX) + 'deg) rotateY(' + (cfg.baseRy + tiltY) + 'deg)';
      if (cfg.z) {
        transform += ' translateZ(' + cfg.z + 'px)';
      }
      transform += ' translateY(' + (scrollY * cfg.speed) + 'px)';
      cfg.el.style.transform = transform;
    });
  }

  if (!reduceMotion) {
    window.addEventListener('mousemove', function (event) {
      var nx = (event.clientX / window.innerWidth) * 2 - 1;
      var ny = (event.clientY / window.innerHeight) * 2 - 1;
      targetTiltY = nx * 8;
      targetTiltX = ny * -8;
    });
    window.addEventListener('mouseleave', function () {
      targetTiltX = 0;
      targetTiltY = 0;
    });
    window.addEventListener('scroll', function () {
      scrollY = window.scrollY || 0;
      applyTransforms();
    }, { passive: true });
  }

  function tick() {
    // Ease the tilt toward the target for a smooth 3D feel.
    tiltX += (targetTiltX - tiltX) * 0.08;
    tiltY += (targetTiltY - tiltY) * 0.08;
    applyTransforms();
    requestAnimationFrame(tick);
  }

  applyTransforms();

  if (!reduceMotion) {
    requestAnimationFrame(tick);
  }
})();
