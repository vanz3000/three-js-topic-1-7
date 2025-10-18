import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

/**
 * Base
 */
// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

// Geometries showcase

// 1) Box with subdivisions (wireframe)
const boxGeometry = new THREE.BoxGeometry(1, 1, 1, 2, 2, 2)
const boxMaterial = new THREE.MeshBasicMaterial({ color: 0xff6600, wireframe: true })
const boxMesh = new THREE.Mesh(boxGeometry, boxMaterial)
boxMesh.position.x = -3
scene.add(boxMesh)

// 2) Sphere with high segments
const sphereGeometry = new THREE.SphereGeometry(0.75, 32, 32)
const sphereMaterial = new THREE.MeshBasicMaterial({ color: 0x0080ff, wireframe: true })
const sphereMesh = new THREE.Mesh(sphereGeometry, sphereMaterial)
sphereMesh.position.x = -1
scene.add(sphereMesh)

// 3) Custom triangle via BufferGeometry
const triangleGeometry = new THREE.BufferGeometry()
const trianglePositions = new Float32Array([
    0, 0, 0,
    0, 1, 0,
    1, 0, 0
])
triangleGeometry.setAttribute('position', new THREE.BufferAttribute(trianglePositions, 3))
const triangleMaterial = new THREE.MeshBasicMaterial({ color: 0x00ffff, wireframe: true })
const triangleMesh = new THREE.Mesh(triangleGeometry, triangleMaterial)
triangleMesh.position.x = 1
scene.add(triangleMesh)

// 4) Random triangles
const randomGeometry = new THREE.BufferGeometry()
const triangleCount = 50
const randomPositions = new Float32Array(triangleCount * 3 * 3)
for (let i = 0; i < randomPositions.length; i++) {
    randomPositions[i] = (Math.random() - 0.5) * 4
}
randomGeometry.setAttribute('position', new THREE.BufferAttribute(randomPositions, 3))
const randomMaterial = new THREE.MeshBasicMaterial({ color: 0xffff00, wireframe: true })
const randomMesh = new THREE.Mesh(randomGeometry, randomMaterial)
randomMesh.position.x = 3
scene.add(randomMesh)

// Sizes
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

window.addEventListener('resize', () =>
{
    // Update sizes
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    // Update camera
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    // Update renderer
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

// Camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.z = 3
scene.add(camera)

// Controls
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

// Renderer
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

// Animate
const clock = new THREE.Clock()

const tick = () =>
{
    const elapsedTime = clock.getElapsedTime()

    // Update controls
    controls.update()

    // Render
    renderer.render(scene, camera)

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()