import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js';

export function createControls(camera, renderer) {

    const controls = new PointerLockControls(
        camera,
        renderer.domElement
    );

    // Activate controls on click
    renderer.domElement.addEventListener('click', () => {
        controls.lock();
    });

    // Keyboard states
    const keys = {
        KeyW: false,
        KeyA: false,
        KeyS: false,
        KeyD: false
    };

    document.addEventListener('keydown', (event) => {
        if (event.code in keys) {
            keys[event.code] = true;
        }
    });

    document.addEventListener('keyup', (event) => {
        if (event.code in keys) {
            keys[event.code] = false;
        }
    });

    // Reset keys
    function resetKeys() {
        for (const key in keys) {
            keys[key] = false;
        }
    }

    controls.addEventListener('unlock', resetKeys);
    window.addEventListener('blur', resetKeys);

    // Movement speed
    const speed = 3;

    function update(deltaTime) {

        if (!controls.isLocked) return;

        if (keys.KeyW) {
            controls.moveForward(speed * deltaTime);
        }

        if (keys.KeyS) {
            controls.moveForward(-speed * deltaTime);
        }

        if (keys.KeyA) {
            controls.moveRight(-speed * deltaTime);
        }

        if (keys.KeyD) {
            controls.moveRight(speed * deltaTime);
        }

        // Room boundaries
        camera.position.x = Math.max(
            -5.5, Math.min(5.5, camera.position.x)
        );

        camera.position.z = Math.max(
            -4.5, Math.min(4.5, camera.position.z)
        );

        // Fixed camera height
        camera.position.y = 1.7;
    }

    return { controls, update };
}