import * as THREE from 'three';

export function createRoom(scene) {

    // Materials
    const floorMaterial = new THREE.MeshStandardMaterial({
        color: 0x795548
    });

    const wallMaterial = new THREE.MeshStandardMaterial({
        color: 0xd8c7a9
    });

    const woodMaterial = new THREE.MeshStandardMaterial({
        color: 0x593c26
    });

    const glassMaterial = new THREE.MeshStandardMaterial({
        color: 0xb5d5e5,
        transparent: true,
        opacity: 0.35,
        roughness: 0.1,
        side: THREE.DoubleSide
    });

    // Function for creating boxes
    function createBox(w, h, d, x, y, z, material) {
        const geometry = new THREE.BoxGeometry(w, h, d);
        const mesh = new THREE.Mesh(geometry, material);

        mesh.position.set(x, y, z);
        scene.add(mesh);

        return mesh;
    }

    // Floor
    const floor = new THREE.Mesh(
        new THREE.PlaneGeometry(12, 10),
        floorMaterial
    );

    floor.rotation.x = -Math.PI / 2;
    scene.add(floor);

    // Left wall
    createBox(0.2, 4, 10, -6, 2, 0, wallMaterial);

    // Right wall
    createBox(0.2, 4, 10, 6, 2, 0, wallMaterial);

    // Back wall - bottom
    createBox(12, 1, 0.2, 0, 0.5, -5, wallMaterial);

    // Back wall - top
    createBox(12, 1, 0.2, 0, 3.5, -5, wallMaterial);

    // Back wall - left section
    createBox(2, 2, 0.2, -5, 2, -5, wallMaterial);

    // Back wall - middle section
    createBox(4, 2, 0.2, 0, 2, -5, wallMaterial);

    // Back wall - right section
    createBox(2, 2, 0.2, 5, 2, -5, wallMaterial);

    // Function for creating windows
    function createWindow(x) {

        const y = 2;
        const z = -5;

        // Left frame
        createBox(0.12, 2, 0.25,
            x - 0.94, y, z, woodMaterial);

        // Right frame
        createBox(0.12, 2, 0.25,
            x + 0.94, y, z, woodMaterial);

        // Top frame
        createBox(2, 0.12, 0.25,
            x, y + 0.94, z, woodMaterial);

        // Bottom frame
        createBox(2, 0.12, 0.25,
            x, y - 0.94, z, woodMaterial);

        // Vertical divider
        createBox(0.08, 2, 0.15,
            x, y, z, woodMaterial);

        // Horizontal divider
        createBox(2, 0.08, 0.15,
            x, y, z, woodMaterial);

        // Glass
        createBox(1.8, 1.8, 0.02,
            x, y, z, glassMaterial);

        // Window sill
        createBox(2.2, 0.12, 0.5,
            x, 0.94, -4.85, woodMaterial);
    }

    // Two windows
    createWindow(-3);
    createWindow(3);

    // Front wall - left section
    createBox(5, 4, 0.2, -3.5, 2, 5, wallMaterial);

    // Front wall - right section
    createBox(5, 4, 0.2, 3.5, 2, 5, wallMaterial);

    // Wall above the door
    createBox(2, 1.2, 0.2, 0, 3.4, 5, wallMaterial);

    // Wooden door
    createBox(1.8, 2.7, 0.15,
        0, 1.35, 5, woodMaterial);

    // Door frame
    createBox(0.1, 2.8, 0.3,
        -0.95, 1.4, 5, woodMaterial);

    createBox(0.1, 2.8, 0.3,
        0.95, 1.4, 5, woodMaterial);

    createBox(2, 0.1, 0.3,
        0, 2.75, 5, woodMaterial);

    // Door handle
    const handleMaterial = new THREE.MeshStandardMaterial({
        color: 0xb08d57,
        metalness: 0.8,
        roughness: 0.3
    });

    createBox(0.2, 0.08, 0.12,
        0.65, 1.3, 4.87, handleMaterial);

    // Ceiling
    const ceilingMaterial = new THREE.MeshStandardMaterial({
        color: 0xe8dfd0
    });

    createBox(12, 0.2, 10,
        0, 4.1, 0, ceilingMaterial);
}