import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);

const camera = new THREE.PerspectiveCamera(75, innerWidth / innerHeight, 0.1, 500);
camera.position.set(0, 80, 60);          // high up, looking down at the map

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement); // "editor view"

scene.add(new THREE.HemisphereLight(0xffffff, 0x444444, 1));
const sun = new THREE.DirectionalLight(0xffffff, 1.5);
sun.position.set(30, 50, 20);
scene.add(sun);

scene.add(new THREE.GridHelper(100, 100)); // 1 square = 1 m, matches your paper

renderer.setAnimationLoop(() => {
  controls.update();
  renderer.render(scene, camera);
});

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});
function createWall(length, height, rotation, position, color, thickness) {
  const geometry = new THREE.BoxGeometry(length, height, thickness);
  const material = new THREE.MeshStandardMaterial({ color: color });
  const wall = new THREE.Mesh(geometry, material);

  wall.position.set(position.x, height / 2, position.z);
  wall.rotation.y = rotation;

  scene.add(wall);
  return wall;
}
const overlay = document.getElementById("startOverlay")
function showmap() {
  camera.position.set(0, 40, 40);
  camera.lookAt(0, 0, 0);
}

function startgame () {
  if (overlay.classList.contains("hidden")) return;
  overlay.classList.add("hidden");
  showmap()
}

overlay.addEventListener("click", startgame);

setTimeout(startgame, 10000);

createWall(5, 3, 0, { x:-5, z:-5},0xc2a878, 0.5 )