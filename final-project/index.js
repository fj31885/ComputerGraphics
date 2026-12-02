import * as THREE from 'three';
import { createRoom } from './room.js';
import { createControls } from './controls.js';

// Scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xd6d0c4);

// Camera
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camera.position.set(0, 1.7, 4);
camera.lookAt(0, 1.7, 0);

// Room
createRoom(scene);

// Lighting
const light = new THREE.AmbientLight(0xffffff, 2);
scene.add(light);

// Renderer
const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
document.getElementById('scene').appendChild(renderer.domElement);

// Controls
const movement = createControls(camera, renderer);

// Time
let previousTime = performance.now();

// Window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Animation
function animate() {
    requestAnimationFrame(animate);

    const currentTime = performance.now();

    const deltaTime = Math.min(
        (currentTime - previousTime) / 1000,
        0.05
    );

    previousTime = currentTime;

    movement.update(deltaTime);

    renderer.render(scene, camera);
}

animate();