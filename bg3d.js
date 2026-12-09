/* 3D background for the portfolio.
   Depends on three.min.js loaded from CDN in index.html.
   Creates a fixed, full-screen canvas behind the page content. */

(function () {
  'use strict';

  var THREE = window.THREE;
  if (!THREE) {
    return;
  }

  function cssVar(name, fallback) {
    var value = getComputedStyle(document.documentElement).getPropertyValue(name);
    return (value && value.trim()) || fallback;
  }

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(
    55,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );
  camera.position.set(0, 0, 16);

  var renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  // Fixed, full-screen layer behind the page content.
  var container = document.createElement('div');
  container.className = 'bg3d';
  container.setAttribute('aria-hidden', 'true');
  document.body.appendChild(container);

  var canvas = document.createElement('canvas');
  container.appendChild(canvas);
  renderer.setCanvas(canvas);
  renderer.setSize(window.innerWidth, window.innerHeight);

  // Match the current theme's colors.
  var bg = cssVar('--background', '#f6f7fb');
  var accent = cssVar('--accent', '#4f46e5');
  var accent2 = cssVar('--accent-2', '#06b6d4');

  scene.background = new THREE.Color(bg);

  // Lights
  scene.add(new THREE.AmbientLight(0xffffff, 0.55));
  var keyLight = new THREE.DirectionalLight(0xffffff, 0.9);
  keyLight.position.set(6, 8, 6);
  scene.add(keyLight);
  var fillLight = new THREE.DirectionalLight(0xffffff, 0.35);
  fillLight.position.set(-6, -2, 4);
  scene.add(fillLight);

  // Floor grid
  var grid = new THREE.GridHelper(40, 40, accent, accent2);
  grid.position.y = -5;
  grid.material.transparent = true;
  grid.material.opacity = 0.35;
  scene.add(grid);

  // Floating geometric shapes
  var shapes = [];

  function addShape(geometry, color, x, y, z) {
    var material = new THREE.MeshStandardMaterial({
      color: color,
      roughness: 0.4,
      metalness: 0.3
    });
    var mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.userData.base = { x: x, y: y, z: z };
    mesh.userData.phase = Math.random() * Math.PI * 2;
    mesh.userData.speed = 0.5 + Math.random() * 0.8;
    scene.add(mesh);
    shapes.push(mesh);
  }

  addShape(new THREE.BoxGeometry(1.5, 1.5, 1.5), accent, -4.5, 1.5, -2);
  addShape(new THREE.BoxGeometry(1.1, 1.1, 1.1), accent2, 4.5, 0.9, -3);
  addShape(new THREE.SphereGeometry(0.85), accent, 0.5, 2.4, -3.5);
  addShape(new THREE.TorusKnotGeometry(0.7, 0.28, 220, 36), accent2, -1.5, 1.2, -1);
  addShape(new THREE.IcosahedronGeometry(0.7), accent, 1.5, 0.6, 0.5);
  addShape(new THREE.ConeGeometry(0.6, 1.4, 8), accent2, -2.5, 0.7, 1.5);

  // Animate
  var clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    var t = clock.getElapsedTime();
    shapes.forEach(function (mesh) {
      var base = mesh.userData.base;
      var phase = mesh.userData.phase;
      var speed = mesh.userData.speed;
      mesh.position.x = base.x + Math.sin(t * speed + phase) * 0.3;
      mesh.position.y = base.y + Math.sin(t * speed * 1.3 + phase) * 0.35;
      mesh.position.z = base.z;
      mesh.rotation.x += 0.002 * speed;
      mesh.rotation.y += 0.0012 * speed;
    });
    renderer.render(scene, camera);
  }

  window.addEventListener('resize', function () {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    renderer.render(scene, camera);
  } else {
    animate();
  }
})();
