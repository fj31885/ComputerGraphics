import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js';
import { MTLLoader } from 'three/addons/loaders/MTLLoader.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x444444);

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camera.position.set(3, 3, 5);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

// Ndriçimi
scene.add(new THREE.AmbientLight(0xffffff, 1));

const light = new THREE.DirectionalLight(0xffffff, 1.5);
light.position.set(5, 10, 5);
scene.add(light);

// Ngarkimi i materialeve
const mtlLoader = new MTLLoader();
mtlLoader.setPath('./models/');

mtlLoader.load('3d.mtl', (materials) => {

    materials.preload();

    // Ngarkimi i modelit me materialet origjinale
    const objLoader = new OBJLoader();

    objLoader.setMaterials(materials);
    objLoader.setPath('./models/');

    objLoader.load('3d.obj', (object) => {

        const box = new THREE.Box3().setFromObject(object);
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3());

        const scale = 3 / Math.max(size.x, size.y, size.z);

        object.scale.setScalar(scale);
        object.position.copy(center.multiplyScalar(-scale));

        scene.add(object);

        console.log('Modeli me teksturë u ngarkua!');
    });
});

// Resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Animacioni
function animate() {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
}

animate();