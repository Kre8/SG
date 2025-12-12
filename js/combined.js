import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.121.1/build/three.module.js";
import { GLTFLoader } from "https://cdn.jsdelivr.net/npm/three@0.121.1/examples/jsm/loaders/GLTFLoader.js";

// -------------------------
// Scene + Camera + Renderer
// -------------------------

        const canvas = document.querySelector('canvas.scenelong');
const scene = new THREE.Scene();
    window.addEventListener("load", () => {
    setTimeout(() => {
const sizes = {
width: window.innerWidth,
height: window.innerHeight
};

const camera = new THREE.PerspectiveCamera(48, sizes.width / sizes.height, 10.3, 320);
camera.position.set(1.5, -1, 30);
scene.add(camera);

const renderer = new THREE.WebGLRenderer({
canvas: canvas,
antialias: true,
alpha: true
});
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1));
renderer.outputEncoding = THREE.sRGBEncoding;

window.addEventListener('resize', () => {
sizes.width = window.innerWidth;
sizes.height = window.innerHeight;
camera.aspect = sizes.width / sizes.height;
camera.updateProjectionMatrix();
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1));
});

// -------------------------
// Lights
// -------------------------
const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
scene.add(ambientLight);

const light = new THREE.PointLight(0xffffff, 1.2, 500);
light.position.set(0, 0, 50);
scene.add(light);


// -------------------------
// Load 3D Model
// -------------------------
const loader = new GLTFLoader();
let myModel;
loader.load('Background/untitled3.gltf', (gltf) => {
myModel = gltf.scene;
scene.add(myModel);
});

// -------------------------
// Foreground Elements
// -------------------------
const tiltContainer = document.querySelector('.tilterymain');
const tiltElement = document.querySelector('.body');
const genusElements = document.querySelectorAll('.genus');

let sharedTargetX = 0;
let sharedTargetY = 0;

// Smooth light positions
let targetLightPos = new THREE.Vector3(0, 10, 50);
let currentLightPos = new THREE.Vector3(0, 10, 50);

// -------------------------
// Mouse Handling
// -------------------------
document.addEventListener('mousemove', (e) => {
if (!tiltContainer) return;



// Update shine per tile
genusElements.forEach((genus) => {
const rect = genus.getBoundingClientRect();
const genusCenterX = rect.left + rect.width / 2;
const genusCenterY = rect.top + rect.height / 2;

const relX = ((e.clientX - genusCenterX) / rect.width) * 50 + 50;
const relY = ((e.clientY - genusCenterY) / rect.height) * 50 + 50;
const distance = Math.hypot(e.clientX - genusCenterX, e.clientY - genusCenterY);
const intensity = Math.max(0.2, 1 - distance / 800);

genus.style.setProperty('--shine-x', `${relX}%`);
genus.style.setProperty('--shine-y', `${relY}%`);
genus.style.setProperty('--shine-intensity', intensity.toFixed(2));
});


// Set target light position for easing
targetLightPos.x = (e.clientX / window.innerWidth - 0.5) *40;
targetLightPos.y = -(e.clientY / window.innerHeight - 0.5) *40;
targetLightPos.z = 40;
});

// -------------------------
// Animation Loop
// -------------------------
const clock = new THREE.Clock();

function animate() {
const elapsedTime = clock.getElapsedTime();

// Smooth light movement (lerp)
currentLightPos.lerp(targetLightPos, 0.1);
light.position.copy(currentLightPos, 0.1);


// Shadow offset (from light position, scaled)
const length = parseFloat(getComputedStyle(document.documentElement)
.getPropertyValue('--shadow-length'));
const opacity = parseFloat(getComputedStyle(document.documentElement)
.getPropertyValue('1'));

const lightOffsetX = (light.position.x / 50) * length;
const lightOffsetY = (light.position.y / 50) * length;

genusElements.forEach(genus => {
genus.style.filter = `drop-shadow(${-lightOffsetX}px ${-lightOffsetY}2px 8px rgba(0,0,0,0.99))`;


});

renderer.render(scene, camera);
requestAnimationFrame(animate);
}

animate();
}, 1500); // delay for filter.js to load
});