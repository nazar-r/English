import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function BackgroundAnimation() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    let renderer: THREE.WebGLRenderer
    try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true }) } catch { return }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100)
    camera.position.z = 12
    const group = new THREE.Group()
    scene.add(group)
    const colors = getComputedStyle(container)
    const shape = new THREE.Mesh(new THREE.IcosahedronGeometry(2.15, 2), new THREE.MeshPhysicalMaterial({ color: colors.getPropertyValue('--color-scene-shape').trim(), roughness: 0.25, metalness: 0.05, flatShading: true }))
    group.add(shape)
    const ring = new THREE.Mesh(new THREE.TorusGeometry(3.1, 0.025, 12, 160), new THREE.MeshBasicMaterial({ color: colors.getPropertyValue('--color-scene-ring').trim() }))
    ring.rotation.x = 1.1
    ring.rotation.y = 0.3
    group.add(ring)
    const ringTwo = new THREE.Mesh(new THREE.TorusGeometry(3.5, 0.012, 8, 160), new THREE.MeshBasicMaterial({ color: colors.getPropertyValue('--color-scene-ring-secondary').trim() }))
    ringTwo.rotation.x = 1.1
    ringTwo.rotation.y = -0.5
    group.add(ringTwo)
    scene.add(new THREE.AmbientLight(0xffffff, 1.8))
    const light = new THREE.DirectionalLight(0xffffff, 3)
    light.position.set(-3, 5, 8)
    scene.add(light)
    const resize = () => {
      const width = container.clientWidth
      const height = container.clientHeight
      renderer.setSize(width, height)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      group.position.x = width < 700 ? 1.3 : 2.8
      group.position.y = width < 700 ? -1.6 : -0.1
      group.scale.setScalar(width < 700 ? 0.72 : 1)
    }
    resize()
    window.addEventListener('resize', resize)
    let pointerX = 0
    let pointerY = 0
    const move = (event: PointerEvent) => { pointerX = event.clientX / window.innerWidth - 0.5; pointerY = event.clientY / window.innerHeight - 0.5 }
    window.addEventListener('pointermove', move)
    let frame = 0
    const animate = () => {
      frame = requestAnimationFrame(animate)
      shape.rotation.y += 0.003
      shape.rotation.x += 0.001
      group.rotation.y += (pointerX * 0.3 - group.rotation.y) * 0.03
      group.rotation.x += (pointerY * 0.2 - group.rotation.x) * 0.03
      renderer.render(scene, camera)
    }
    animate()
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
      shape.geometry.dispose(); (shape.material as THREE.Material).dispose()
      ring.geometry.dispose(); (ring.material as THREE.Material).dispose()
      ringTwo.geometry.dispose(); (ringTwo.material as THREE.Material).dispose()
      renderer.dispose()
      container.removeChild(renderer.domElement)
    }
  }, [])

  return <div className="hero-scene" ref={containerRef} aria-hidden="true" />
}