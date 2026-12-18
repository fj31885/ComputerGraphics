import * as THREE from 'three'
import { EXRLoader } from 'three/addons/loaders/EXRLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xf0ebb9);

const renderer = new THREE.WebGLRenderer({antialias: true});
renderer.setSize(window.innerWidth, window.innerHeight);
document.getElementById('scene').appendChild(renderer.domElement);

const VIEW = 13;
const S = 2;

const aspect = window.innerWidth / window.innerHeight;
const camera = new THREE.OrthographicCamera(
-VIEW * aspect,
VIEW * aspect,
VIEW,
-VIEW,
0.1,
200);
camera.position.set(17, 17, 17);
scene.add(new THREE.AxesHelper(2));

const textureLoader = new THREE.TextureLoader();
const exrLoader = new EXRLoader();
const floorColor = textureLoader.load('textures/interior_tiles_diff_4k.jpg');
const floorNormal = exrLoader.load('textures/interior_tiles_nor_gl_4k.jpg');
const floorRoughness = exrLoader.load('textures/interior_tiles_rough_4k.jpg');
floorColor.colorSpace = THREE.SRGBColorSpace;

const floorGeometry = new THREE.PlaneGeometry(10, 8);
const floorMaterial = new THREE.MeshStandardMaterial({
map: floorColor,
normalMap: floorNormal,
roughnessMap: floorRoughness,
});
const floorMesh = new THREE.Mesh(floorGeometry, floorMaterial);
floorMesh.rotation.x = -Math.PI / 2;
floorMesh.receiveShadow = true;
const wallMaterial = new THREE.MeshStandardMaterial({color: 0xffeeee});
const wallsData = [
[10, 0, -4, 0],
[10, 0, 4, Math.PI],
[8, -5, 0, Math.PI / 2],
[8, 5, 0, -Math.PI / 2]
];

for (const [width, x, z, rotationY] of wallsData) {
const wallGeometry = new THREE.PlaneGeometry(width, 3);
const wallMesh = new THREE.Mesh(wallGeometry, wallMaterial);
wallMesh.position.set(x, 1.5, z);
wallMesh.rotation.y = rotationY;
scene.add(wallMesh);
}

scene.add(floorMesh);

const sun = new THREE.DirectionalLight(0xffffd0, 1);
sun.position.set(-10, 6, 3);
sun.castShadow = true;
sun.shadow.mapSize.width = 1024;
sun.shadow.mapSize.height = 1024;

renderer.shadowMap.enabled = true;

const gltfLoader = new GLTFLoader();

const deskScene = (await gltfLoader.loadAsync('models/table.glb')).scene;
deskScene.scale.setScalar(S);
deskScene.traverse((child) => {
if (child.isMesh) {
child.castShadow = true;
child.receiveShadow = true;
}
})

const tableBox = new THREE.Box3().setFromObject(deskScene);
const tableCenter = tableBox.getCenter(new THREE.Vector3());
deskScene.position.set(-tableCenter.x, -tableCenter.y, -tableCenter.z);
const studentDesk = new THREE.Group();
studentDesk.add(deskScene);

const desk1 = studentDesk.clone();
desk1.position.set(-3, 0, -2);
scene.add(desk1);

scene.add(sun);
const controls = new OrbitControls(camera, renderer.domElement);


const loader = new OBJLoader();

loader.load('./models/modeli.obj', (object) => {
    object.position.set(0, 0, 0);
    object.scale.set(1, 1, 1);
    scene.add(object);
});

function animate()
{
requestAnimationFrame(animate);
controls.update();
renderer.render(scene, camera);
}

animate();