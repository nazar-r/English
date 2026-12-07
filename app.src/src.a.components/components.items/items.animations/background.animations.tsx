import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

const BackgroundAnimation = () => {
  const containerRef = useRef<any>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    let renderer: any
    try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true }) } catch { return }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    container.appendChild(renderer.domElement)
    const scene = new THREE.Scene()
    const pmrem = new THREE.PMREMGenerator(renderer)
    const envScene = new RoomEnvironment()
    const envMap = pmrem.fromScene(envScene, 0.04).texture
    scene.environment = envMap
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100)
    camera.position.z = 12
    const group = new THREE.Group()
    scene.add(group)
    const colors = getComputedStyle(container)
    const material = new THREE.MeshPhysicalMaterial({
      color: colors.getPropertyValue('--color-scene-shape').trim(),
      roughness: 0.08,
      metalness: 0,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      envMapIntensity: 1.3,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    })
    const shape = new THREE.Group()
    group.add(shape)
    const cubeGeometry = new RoundedBoxGeometry(1, 1, 1, 3, 0.18)
      ;[
        { size: 2.6, x: 0, y: 0, z: 0 },
        { size: 1.6, x: 2.2, y: 1.3, z: 0.6 },
        { size: 1.0, x: -1.9, y: -1.7, z: 0.8 },
      ].forEach(({ size, x, y, z }, i) => {
        const cube = new THREE.Mesh(cubeGeometry, material)
        cube.scale.setScalar(size)
        cube.position.set(x, y, z)
        cube.rotation.set(0.4 + x * 0.1, 0.5 + y * 0.1, 0.2)
        cube.renderOrder = i
        shape.add(cube)
      })
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(3.1, 0.012, 6, 96),
      new THREE.MeshBasicMaterial({ color: colors.getPropertyValue('--color-scene-ring-secondary').trim() })
    )
    ring.rotation.x = 1.1
    ring.rotation.y = 0.3
    // group.add(ring)

    const ringTwo = new THREE.Mesh(
      new THREE.TorusGeometry(3.5, 0.012, 6, 96),
      new THREE.MeshBasicMaterial({ color: colors.getPropertyValue('--color-scene-ring-secondary').trim() })
    )
    ringTwo.rotation.x = 1.1
    ringTwo.rotation.y = -0.5
    // group.add(ringTwo)
    scene.add(new THREE.AmbientLight(0xffffff, 1.8))
    const light = new THREE.DirectionalLight(0xffffff, 3)
    light.position.set(-3, 5, 8)
    scene.add(light)

    const resize = () => {
      const width = container.clientWidth
      const height = container.clientHeight
      const isMobile = width <= 700

      renderer.setSize(width, height)
      camera.aspect = width / height
      camera.updateProjectionMatrix()

      group.position.x = isMobile ? 2.7 : 2.8
      group.position.y = isMobile ? -0.5 : -0.5
      group.scale.setScalar(isMobile ? 1 : 1)
    }

    resize()
    window.addEventListener('resize', resize)
    let pointerX = 0
    let pointerY = 0
    const move = (event: any) => { pointerX = event.clientX / window.innerWidth - 0.5; pointerY = event.clientY / window.innerHeight - 0.5 }
    window.addEventListener('pointermove', move)
    let frame = 0
    const animate = () => {
      frame = requestAnimationFrame(animate)
      shape.rotation.y += 0.003
      shape.rotation.x += 0.001
      group.rotation.y += (pointerX * 0.48 - group.rotation.y) * 0.03
      group.rotation.x += (pointerY * 0.32 - group.rotation.x) * 0.03
      renderer.render(scene, camera)
    }
    animate()
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
      cubeGeometry.dispose()
      material.dispose()
      envMap.dispose()
      envScene.dispose()
      pmrem.dispose()
      ring.geometry.dispose(); ring.material.dispose()
      ringTwo.geometry.dispose(); ringTwo.material.dispose()
      renderer.dispose()
      container.removeChild(renderer.domElement)
    }
  }, [])

  return <div className="hero-scene" ref={containerRef} aria-hidden="true" />
}

export default BackgroundAnimation