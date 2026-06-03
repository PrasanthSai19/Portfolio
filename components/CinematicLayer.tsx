'use client'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function CinematicLayer() {
  const mountRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!mountRef.current) return
    const mount = mountRef.current
    const W = window.innerWidth, H = window.innerHeight
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, W/H, 0.1, 1000)
    camera.position.z = 5
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false })
    renderer.setSize(W, H)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    renderer.setClearColor(0x000000, 0)
    mount.appendChild(renderer.domElement)

    const COUNT = 180
    const positions = new Float32Array(COUNT*3)
    const sizes = new Float32Array(COUNT)
    const colors = new Float32Array(COUNT*3)
    const speeds = new Float32Array(COUNT)
    const phases = new Float32Array(COUNT)
    const amplitudes = new Float32Array(COUNT)
    const palette = [
      new THREE.Color('#e8681a'), new THREE.Color('#f4843a'),
      new THREE.Color('#f5a623'), new THREE.Color('#ffffff'),
      new THREE.Color('#4a7fa5'), new THREE.Color('#c4501a')
    ]
    for (let i=0;i<COUNT;i++) {
      const i3=i*3
      positions[i3]=(Math.random()-.5)*18; positions[i3+1]=(Math.random()-.5)*12; positions[i3+2]=(Math.random()-.5)*6
      sizes[i]=Math.random()*24+4
      const col=palette[Math.floor(Math.random()*palette.length)]
      colors[i3]=col.r; colors[i3+1]=col.g; colors[i3+2]=col.b
      speeds[i]=Math.random()*0.3+0.05; phases[i]=Math.random()*Math.PI*2; amplitudes[i]=Math.random()*0.8+0.2
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions,3))
    geo.setAttribute('color', new THREE.BufferAttribute(colors,3))
    geo.setAttribute('size', new THREE.BufferAttribute(sizes,1))

    const c2 = document.createElement('canvas'); c2.width=64; c2.height=64
    const cx = c2.getContext('2d')!
    const grd = cx.createRadialGradient(32,32,0,32,32,32)
    grd.addColorStop(0,'rgba(255,255,255,1)'); grd.addColorStop(0.3,'rgba(255,255,255,0.6)')
    grd.addColorStop(0.7,'rgba(255,255,255,0.1)'); grd.addColorStop(1,'rgba(255,255,255,0)')
    cx.fillStyle=grd; cx.beginPath(); cx.arc(32,32,32,0,Math.PI*2); cx.fill()
    const tex = new THREE.CanvasTexture(c2)

    const mat = new THREE.PointsMaterial({map:tex,vertexColors:true,sizeAttenuation:true,blending:THREE.AdditiveBlending,transparent:true,opacity:0.5,depthWrite:false})
    const pts = new THREE.Points(geo,mat)
    scene.add(pts)
    const base = positions.slice()
    let mx=0,my=0,tx=0,ty=0
    const onMM=(e:MouseEvent)=>{mx=(e.clientX/window.innerWidth-.5)*2;my=-(e.clientY/window.innerHeight-.5)*2}
    window.addEventListener('mousemove',onMM)
    const onR=()=>{const w=window.innerWidth,h=window.innerHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h)}
    window.addEventListener('resize',onR)
    let raf:number, t=0
    const animate=()=>{raf=requestAnimationFrame(animate);t+=0.008
      const pos=geo.attributes.position as THREE.BufferAttribute
      for(let i=0;i<COUNT;i++){const i3=i*3;pos.array[i3]=base[i3]+Math.sin(t*speeds[i]+phases[i])*amplitudes[i]*0.5;pos.array[i3+1]=base[i3+1]+Math.cos(t*speeds[i]*0.7+phases[i]*1.3)*amplitudes[i]*0.4;pos.array[i3+2]=base[i3+2]+Math.sin(t*speeds[i]*0.5)*0.3}
      pos.needsUpdate=true
      tx+=(mx-tx)*0.035; ty+=(my-ty)*0.035
      camera.position.x=tx*0.6; camera.position.y=ty*0.4; camera.lookAt(scene.position)
      renderer.render(scene,camera)
    }
    animate()
    return ()=>{cancelAnimationFrame(raf);window.removeEventListener('mousemove',onMM);window.removeEventListener('resize',onR);geo.dispose();mat.dispose();tex.dispose();renderer.dispose();mount.removeChild(renderer.domElement)}
  },[])
  return <div ref={mountRef} style={{position:'absolute',inset:0,pointerEvents:'none',zIndex:3}} />
}
