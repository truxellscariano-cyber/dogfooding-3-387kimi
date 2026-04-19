import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

// Scene setup
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a1a2e);

// Camera setup - FIX 1: Adjusted camera position to properly view the scene
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camera.position.z = 8; // FIX: Changed from 0.5 to 8 to see all cubes properly

// Renderer setup
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.getElementById('canvas-container').appendChild(renderer.domElement);

// OrbitControls
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

// Lighting - FIX 2: Added ambient light for better visibility
const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(5, 5, 5);
scene.add(directionalLight);

// FIX: Added ambient light to illuminate the scene evenly
const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
scene.add(ambientLight);

// Create cubes
const cubes = [];
const colors = [0xff0000, 0x00ff00, 0x0000ff, 0xffff00, 0xff00ff];

for (let i = 0; i < 5; i++) {
    // FIX 3: Corrected material color assignment
    const geometry = new THREE.BoxGeometry(1, 1, 1);
    const material = new THREE.MeshStandardMaterial({ color: colors[i] }); // FIX: Color passed in constructor

    const cube = new THREE.Mesh(geometry, material);

    // Position cubes in a circle
    const angle = (i / 5) * Math.PI * 2;
    cube.position.x = Math.cos(angle) * 3;
    cube.position.y = Math.sin(angle) * 3;
    cube.position.z = 0; // FIX: Explicitly set Z position

    scene.add(cube);
    cubes.push(cube);
}

// Animation loop - FIX 4: Added requestAnimationFrame for continuous animation
function animate() {
    requestAnimationFrame(animate); // FIX: Added missing requestAnimationFrame call

    // Rotate cubes
    cubes.forEach((cube, index) => {
        cube.rotation.x += 0.01;
        cube.rotation.y += 0.01;
    });

    controls.update();
    renderer.render(scene, camera);
}

animate();

// Handle window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
