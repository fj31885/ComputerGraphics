import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

// Scene
const scene = new THREE.Scene();

// Camera
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camera.position.set(2, 2, 3);

// Renderer
const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Texture
const textureLoader = new THREE.TextureLoader();
const texture = textureLoader.load('dice_unwrap.png');

texture.colorSpace = THREE.SRGBColorSpace;

// Geometry
const geometry = new THREE.BoxGeometry(1, 1, 1);

// Custom UV mapping
const uvs = [
    // Right (+X) - Numri 2
    0.50, 2/3,
    0.75, 2/3,
    0.50, 1/3,
    0.75, 1/3,

    // Left (-X) - Numri 4
    0, 2/3,
    0.25, 2/3,
    0, 1/3,
    0.25, 1/3,

    // Top (+Y) - Numri 6
    0.25, 1,
    0.50, 1,
    0.25, 2/3,
    0.50, 2/3,

    // Bottom (-Y) - Numri 5
    0.25, 1/3,
    0.50, 1/3,
    0.25, 0,
    0.50, 0,

    // Front (+Z) - Numri 3
    0.25, 2/3,
    0.50, 2/3,
    0.25, 1/3,
    0.50, 1/3,

    // Back (-Z) - Numri 1
    0.75, 2/3,
    1, 2/3,
    0.75, 1/3,
    1, 1/3
];

// Apply UV mapping
geometry.setAttribute(
    'uv',
    new THREE.Float32BufferAttribute(uvs, 2)
);

// Material
const material = new THREE.MeshBasicMaterial({
    map: texture
});

// Mesh
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);

// OrbitControls
const controls = new OrbitControls(
    camera,
    renderer.domElement
);

controls.update();

// Animation
function animate() {
    requestAnimationFrame(animate);

    renderer.render(scene, camera);
}

animate();