import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camera.position.set(3, 2, 4);

// Texture Loader
const textureLoader = new THREE.TextureLoader();

const brickTexture = textureLoader.load('brick.jpg');
const roofTexture = textureLoader.load('roof.jpg');

brickTexture.colorSpace = THREE.SRGBColorSpace;
roofTexture.colorSpace = THREE.SRGBColorSpace;

// Brick Texture Repeat
brickTexture.wrapS = THREE.RepeatWrapping;
brickTexture.wrapT = THREE.RepeatWrapping;
brickTexture.repeat.set(3, 2);

// Roof Texture Repeat
roofTexture.wrapS = THREE.RepeatWrapping;
roofTexture.wrapT = THREE.RepeatWrapping;
roofTexture.repeat.set(2, 2);

// Cube - Muret e shtepise
const cubeGeometry = new THREE.BoxGeometry(2, 1, 1);

const cubeMaterial = new THREE.MeshStandardMaterial({
    map: brickTexture
});

const cube = new THREE.Mesh(cubeGeometry, cubeMaterial);

scene.add(cube);

// Cone - Kulmi i shtepise
const coneGeometry = new THREE.ConeGeometry(1.5, 1, 4);

const coneMaterial = new THREE.MeshStandardMaterial({
    map: roofTexture
});

const cone = new THREE.Mesh(coneGeometry, coneMaterial);

cone.position.y = 1;
cone.rotation.y = Math.PI / 4;

scene.add(cone);

// Ambient Light
const light = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(light);

// Point Light
const pointLight = new THREE.PointLight(0xffffff, 3, 100);

pointLight.position.set(3, 3, 4);

scene.add(pointLight);

// Renderer
const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);

document.getElementById('scene').appendChild(renderer.domElement);

// OrbitControls
const controls = new OrbitControls(camera, renderer.domElement);

// Animation
function animate() {
    requestAnimationFrame(animate);

    controls.update();

    renderer.render(scene, camera);
}

animate();