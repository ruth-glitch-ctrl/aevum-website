'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { scrollState } from '@/lib/scrollState'

// ─────────────────────────────────────────────────────────────────────────────
// Static time displayed on watch face  (10:10:20 — classic marketing pose)
// ─────────────────────────────────────────────────────────────────────────────
const TIME = { h: 10, m: 10, s: 20 }

function toRad(deg: number) { return deg * Math.PI / 180 }

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number, y: number, w: number, h: number, r: number,
) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.lineTo(x + w - r, y)
  ctx.quadraticCurveTo(x + w, y, x + w, y + r)
  ctx.lineTo(x + w, y + h - r)
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  ctx.lineTo(x + r, y + h)
  ctx.quadraticCurveTo(x, y + h, x, y + h - r)
  ctx.lineTo(x, y + r)
  ctx.quadraticCurveTo(x, y, x + r, y)
  ctx.closePath()
}

// ─────────────────────────────────────────────────────────────────────────────
// Dial face texture  — high-res Submariner-style
// ─────────────────────────────────────────────────────────────────────────────
function buildDialTexture(): THREE.CanvasTexture {
  const S = 2048
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = S
  const ctx = canvas.getContext('2d')!
  const cx = S / 2, cy = S / 2, R = S / 2 - 6

  // Clip to circle
  ctx.save()
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip()

  // Background — very deep black
  ctx.fillStyle = '#030303'; ctx.fillRect(0, 0, S, S)
  const bg = ctx.createRadialGradient(cx - R * 0.08, cy - R * 0.12, 0, cx, cy, R)
  bg.addColorStop(0,   'rgba(28,22,10,0.45)')
  bg.addColorStop(0.5, 'rgba(6,5,2,0.30)')
  bg.addColorStop(1,   'rgba(0,0,0,0.85)')
  ctx.fillStyle = bg; ctx.fillRect(0, 0, S, S)

  // Faint minute-track ring
  ctx.beginPath(); ctx.arc(cx, cy, R * 0.882, 0, Math.PI * 2)
  ctx.strokeStyle = 'rgba(185,160,65,0.14)'; ctx.lineWidth = 2; ctx.stroke()

  // ── 60 minute pips ────────────────────────────────────────────────────────
  for (let i = 0; i < 60; i++) {
    if (i % 5 === 0) continue
    const a = toRad(i * 6 - 90)
    ctx.beginPath()
    ctx.moveTo(cx + Math.cos(a) * R * 0.906, cy + Math.sin(a) * R * 0.906)
    ctx.lineTo(cx + Math.cos(a) * R * 0.876, cy + Math.sin(a) * R * 0.876)
    ctx.strokeStyle = 'rgba(190,165,55,0.60)'; ctx.lineWidth = 2.8; ctx.stroke()
  }

  // ── 5-minute tick marks (larger) ──────────────────────────────────────────
  for (let i = 0; i < 12; i++) {
    if (i === 0 || i === 3) continue
    const a = toRad(i * 30 - 90)
    ctx.beginPath()
    ctx.moveTo(cx + Math.cos(a) * R * 0.912, cy + Math.sin(a) * R * 0.912)
    ctx.lineTo(cx + Math.cos(a) * R * 0.870, cy + Math.sin(a) * R * 0.870)
    ctx.strokeStyle = 'rgba(210,180,62,0.72)'; ctx.lineWidth = 5.0; ctx.stroke()
  }

  // ── Hour indices ──────────────────────────────────────────────────────────
  for (let h = 0; h < 12; h++) {
    if (h === 3) continue   // date window
    const a = toRad(h * 30 - 90)
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(a)

    ctx.shadowColor = '#c8a020'; ctx.shadowBlur = 18

    if (h === 0) {
      // 12 o'clock — large inverted triangle
      ctx.fillStyle = '#e8d068'
      const tBaseY = -(R * 0.682), tTipY = -(R * 0.808)
      const tW = R * 0.068
      ctx.beginPath()
      ctx.moveTo(0, tTipY)
      ctx.lineTo(-tW / 2, tBaseY)
      ctx.lineTo(tW / 2, tBaseY)
      ctx.closePath(); ctx.fill()
      // Lume glow
      ctx.fillStyle = 'rgba(90,225,115,0.20)'; ctx.fill()

    } else if (h === 6 || h === 9) {
      // Double rectangular baton at 6 and 9
      const gap = R * 0.032, bW = R * 0.040, bH = R * 0.112, bY = R * 0.648
      ;[-gap - bW / 2, gap - bW / 2].forEach(ox => {
        ctx.fillStyle = '#dcc858'
        ctx.fillRect(ox, -bY - bH, bW, bH)
        ctx.fillStyle = 'rgba(90,225,115,0.20)'
        ctx.fillRect(ox, -bY - bH, bW, bH)
      })
    } else {
      // Standard rectangular baton
      ctx.fillStyle = '#dcc858'
      const bW = R * 0.044, bH = R * 0.112, bY = R * 0.648
      ctx.fillRect(-bW / 2, -bY - bH, bW, bH)
      ctx.fillStyle = 'rgba(90,225,115,0.20)'
      ctx.fillRect(-bW / 2, -bY - bH, bW, bH)
    }
    ctx.restore()
  }

  // ── Date window at 3 o'clock ──────────────────────────────────────────────
  const dX = cx + R * 0.663, dW = R * 0.180, dH = R * 0.132
  ctx.shadowBlur = 0
  ctx.fillStyle = '#f2f2f2'
  roundRect(ctx, dX - dW / 2, cy - dH / 2, dW, dH, 5); ctx.fill()
  ctx.strokeStyle = '#1c1c1c'; ctx.lineWidth = 3.5
  roundRect(ctx, dX - dW / 2, cy - dH / 2, dW, dH, 5); ctx.stroke()
  ctx.fillStyle = '#0d0d0d'
  ctx.font = `bold ${Math.round(R * 0.108)}px "Arial Narrow", Arial`
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
  ctx.fillText('27', dX, cy)

  // ── Rolex-style Crown logo ────────────────────────────────────────────────
  const crownCY = cy - R * 0.420
  const cs = R * 0.062
  ctx.fillStyle = '#e8d898'; ctx.shadowColor = '#c8a832'; ctx.shadowBlur = 10

  // Base rectangle
  ctx.beginPath()
  ctx.rect(cx - cs * 1.05, crownCY + cs * 0.28, cs * 2.10, cs * 0.26)
  ctx.fill()

  // Three circles (top of crown)
  ;[[-cs * 0.74, cs * 0.02], [0, -cs * 0.26], [cs * 0.74, cs * 0.02]].forEach(([dx, dy]) => {
    ctx.beginPath()
    ctx.arc(cx + dx, crownCY + dy, cs * 0.24, 0, Math.PI * 2)
    ctx.fill()
  })

  // Two small prongs between circles
  ;[-cs * 0.37, cs * 0.37].forEach(dx => {
    ctx.beginPath()
    ctx.moveTo(cx + dx - cs * 0.07, crownCY + cs * 0.22)
    ctx.lineTo(cx + dx,             crownCY - cs * 0.05)
    ctx.lineTo(cx + dx + cs * 0.07, crownCY + cs * 0.22)
    ctx.closePath(); ctx.fill()
  })
  ctx.shadowBlur = 0

  // ── Brand & dial text ────────────────────────────────────────────────────
  ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'center'

  // Brand name — bold white
  ctx.fillStyle = '#f5f2ee'
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 4
  ctx.font = `bold ${Math.round(R * 0.096)}px "Georgia", serif`
  ctx.fillText('AEVUM', cx, cy - R * 0.282)

  // "OYSTER PERPETUAL"
  ctx.fillStyle = 'rgba(205,185,100,0.82)'; ctx.shadowBlur = 2
  ctx.font = `${Math.round(R * 0.038)}px "Georgia", serif`
  ctx.fillText('OYSTER PERPETUAL', cx, cy - R * 0.196)

  // Sub-brand centered (below dial center)
  ctx.fillStyle = '#c8b44a'; ctx.shadowBlur = 0
  ctx.font = `bold ${Math.round(R * 0.048)}px "Arial", sans-serif`
  ctx.fillText('HERCULES', cx, cy + R * 0.212)

  ctx.fillStyle = '#c0aa3e'
  ctx.font = `bold ${Math.round(R * 0.043)}px "Georgia", serif`
  ctx.fillText('SUBMARINER', cx, cy + R * 0.278)

  // Technical specs — small
  ctx.fillStyle = 'rgba(185,165,62,0.72)'
  ctx.font = `${Math.round(R * 0.028)}px "Arial", sans-serif`
  ctx.fillText('1000ft = 300m', cx, cy + R * 0.335)

  ctx.fillStyle = 'rgba(165,148,58,0.62)'
  ctx.font = `${Math.round(R * 0.024)}px "Arial", sans-serif`
  ctx.fillText('SUPERLATIVE CHRONOMETER', cx, cy + R * 0.382)
  ctx.fillText('OFFICIALLY CERTIFIED', cx, cy + R * 0.424)

  // Swiss Made at bottom
  ctx.fillStyle = 'rgba(148,132,52,0.58)'
  ctx.font = `${Math.round(R * 0.026)}px "Arial", sans-serif`
  ctx.fillText('SWISS MADE', cx, cy + R * 0.728)

  ctx.restore()
  return new THREE.CanvasTexture(canvas)
}

// ─────────────────────────────────────────────────────────────────────────────
// Bezel texture — black ceramic with prominent gold pips
// ─────────────────────────────────────────────────────────────────────────────
function buildBezelTexture(): THREE.CanvasTexture {
  const W = 2048, H = 110
  const canvas = document.createElement('canvas'); canvas.width = W; canvas.height = H
  const ctx = canvas.getContext('2d')!

  // Black ceramic gradient
  const grad = ctx.createLinearGradient(0, 0, 0, H)
  grad.addColorStop(0, '#141414'); grad.addColorStop(1, '#080808')
  ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H)

  for (let i = 0; i < 60; i++) {
    const x = (i / 60) * W
    const isFive = i % 5 === 0
    const isQtr  = i % 15 === 0

    if (isQtr) {
      // Gold quarter-hour markers
      const g = ctx.createLinearGradient(0, 0, 0, H * 0.76)
      g.addColorStop(0, '#f0d840'); g.addColorStop(1, '#c8a820')
      ctx.fillStyle = g
      ctx.fillRect(x - 4, 0, 8, H * 0.76)
    } else if (isFive) {
      ctx.fillStyle = '#c8a830'
      ctx.fillRect(x - 3, 0, 6, H * 0.56)
    } else {
      ctx.fillStyle = '#6a5412'
      ctx.fillRect(x - 1.4, 0, 2.8, H * 0.31)
    }
  }

  // Numeric labels
  ctx.fillStyle = '#e8c838'; ctx.font = `bold 22px Arial`; ctx.textAlign = 'center'
  ;([[0.008, '0'], [0.25, '15'], [0.5, '30'], [0.75, '45']] as [number, string][])
    .forEach(([f, t]) => ctx.fillText(t, f * W, H * 0.935))

  // Large gold triangle at 12 o'clock
  ctx.fillStyle = '#f2de40'
  ctx.beginPath()
  ctx.moveTo(20, 0); ctx.lineTo(34, H * 0.80); ctx.lineTo(6, H * 0.80)
  ctx.closePath(); ctx.fill()

  return new THREE.CanvasTexture(canvas)
}

// ─────────────────────────────────────────────────────────────────────────────
// Watch hands — dark body with gold edge accents
// ─────────────────────────────────────────────────────────────────────────────
function buildHands(parent: THREE.Group) {
  const goldMat    = new THREE.MeshStandardMaterial({ color: 0xc8a828, metalness: 0.92, roughness: 0.06 })
  const darkMat    = new THREE.MeshStandardMaterial({ color: 0x141414, metalness: 0.82, roughness: 0.14 })
  const redMat     = new THREE.MeshStandardMaterial({ color: 0xee2200, metalness: 0.60, roughness: 0.20 })
  const lumeGreen  = new THREE.MeshStandardMaterial({ color: 0x88ffaa, metalness: 0.0,  roughness: 0.6, emissive: 0x448844, emissiveIntensity: 0.25 })

  // ── Hour hand ─────────────────────────────────────────────────────────────
  const hg = new THREE.Group()
  // Dark stem body
  const hStem = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.330, 0.034), darkMat)
  hStem.position.y = 0.142; hg.add(hStem)
  // Gold side rails
  ;[-0.036, 0.036].forEach(dx => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.007, 0.310, 0.036), goldMat)
    rail.position.set(dx, 0.142, 0); hg.add(rail)
  })
  // Lume fill strip down center
  const hLume = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.260, 0.037), lumeGreen)
  hLume.position.y = 0.148; hg.add(hLume)
  // Wider paddle section
  const hWide = new THREE.Mesh(new THREE.BoxGeometry(0.104, 0.066, 0.032), darkMat)
  hWide.position.y = 0.325; hg.add(hWide)
  // Mercedes-wheel circle tip
  const hCirc = new THREE.Mesh(new THREE.CylinderGeometry(0.057, 0.057, 0.032, 28), darkMat)
  hCirc.rotation.x = Math.PI / 2; hCirc.position.y = 0.396; hg.add(hCirc)
  const hCircRing = new THREE.Mesh(new THREE.TorusGeometry(0.057, 0.007, 8, 28), goldMat)
  hCircRing.rotation.x = Math.PI / 2; hCircRing.position.y = 0.396; hg.add(hCircRing)
  // Short tail
  const hTail = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.074, 0.032), darkMat)
  hTail.position.y = -0.048; hg.add(hTail)

  hg.rotation.z = -toRad(TIME.h * 30 + TIME.m * 0.5)
  hg.position.z = 0.180
  parent.add(hg)

  // ── Minute hand ────────────────────────────────────────────────────────────
  const mg = new THREE.Group()
  const mMain = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.590, 0.026), darkMat)
  mMain.position.y = 0.255; mg.add(mMain)
  // Gold rails
  ;[-0.025, 0.025].forEach(dx => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.570, 0.028), goldMat)
    rail.position.set(dx, 0.255, 0); mg.add(rail)
  })
  // Lume strip
  const mLume = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.510, 0.029), lumeGreen)
  mLume.position.y = 0.255; mg.add(mLume)
  const mTip  = new THREE.Mesh(new THREE.BoxGeometry(0.020, 0.055, 0.022), darkMat)
  mTip.position.y = 0.572; mg.add(mTip)
  const mTail = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.064, 0.024), darkMat)
  mTail.position.y = -0.044; mg.add(mTail)

  mg.rotation.z = -toRad(TIME.m * 6)
  mg.position.z = 0.194
  parent.add(mg)

  // ── Second hand ────────────────────────────────────────────────────────────
  const sg = new THREE.Group()
  const sMain = new THREE.Mesh(new THREE.BoxGeometry(0.011, 0.660, 0.012), redMat)
  sMain.position.y = 0.270; sg.add(sMain)
  const sTail = new THREE.Mesh(new THREE.BoxGeometry(0.011, 0.130, 0.012), redMat)
  sTail.position.y = -0.082; sg.add(sTail)
  const sCirc = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.012, 18), redMat)
  sCirc.rotation.x = Math.PI / 2; sCirc.position.y = -0.126; sg.add(sCirc)

  sg.rotation.z = -toRad(TIME.s * 6)
  sg.position.z = 0.206
  parent.add(sg)

  // ── Center cap ─────────────────────────────────────────────────────────────
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.036, 28), goldMat)
  cap.rotation.x = Math.PI / 2; cap.position.z = 0.210
  parent.add(cap)
  const capOuter = new THREE.Mesh(new THREE.TorusGeometry(0.042, 0.008, 8, 28), darkMat)
  capOuter.rotation.x = Math.PI / 2; capOuter.position.z = 0.212
  parent.add(capOuter)
}

// ─────────────────────────────────────────────────────────────────────────────
// Oyster bracelet row — DLC black with subtle polish contrast
// ─────────────────────────────────────────────────────────────────────────────
function buildBraceletRow(
  parent: THREE.Group, dir: 1 | -1,
  polished: THREE.Material, brushed: THREE.Material,
) {
  const LINKS = 9
  const LINK_H = 0.228
  const startY = dir * 1.08

  for (let i = 0; i < LINKS; i++) {
    const y = startY + dir * i * LINK_H
    const isEven = i % 2 === 0
    const mA = isEven ? polished : brushed
    const mB = isEven ? brushed  : polished

    // Centre link
    const cL = new THREE.Mesh(new THREE.BoxGeometry(0.420, LINK_H - 0.016, 0.102), mA)
    cL.position.set(0, y, -0.018); parent.add(cL)
    // Centre link chamfer highlight
    const cLTop = new THREE.Mesh(new THREE.BoxGeometry(0.408, LINK_H - 0.020, 0.010), polished)
    cLTop.position.set(0, y, 0.032); parent.add(cLTop)

    // Side links
    ;[-0.306, 0.306].forEach(sx => {
      const sL = new THREE.Mesh(new THREE.BoxGeometry(0.196, LINK_H - 0.016, 0.092), mB)
      sL.position.set(sx, y, -0.022); parent.add(sL)
    })

    // Horizontal gap
    const gap = new THREE.Mesh(
      new THREE.BoxGeometry(0.92, 0.014, 0.108),
      new THREE.MeshStandardMaterial({ color: 0x020202 }),
    )
    gap.position.set(0, y + dir * LINK_H / 2, -0.020); parent.add(gap)

    // Vertical gaps
    ;[-0.204, 0.204].forEach(dx => {
      const vg = new THREE.Mesh(
        new THREE.BoxGeometry(0.012, LINK_H, 0.110),
        new THREE.MeshStandardMaterial({ color: 0x020202 }),
      )
      vg.position.set(dx, y, -0.020); parent.add(vg)
    })
  }

  // Clasp endpiece
  const clasp = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.22, 0.088), brushed)
  clasp.position.set(0, startY + dir * LINKS * LINK_H + dir * 0.06, -0.020)
  parent.add(clasp)
  // Clasp fold detail
  const claspFold = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.014, 0.090),
    new THREE.MeshStandardMaterial({ color: 0x020202 }))
  claspFold.position.set(0, startY + dir * LINKS * LINK_H + dir * 0.06 + dir * 0.08, -0.020)
  parent.add(claspFold)
}

// ─────────────────────────────────────────────────────────────────────────────
// Full watch assembly
// ─────────────────────────────────────────────────────────────────────────────
function buildWatch(scene: THREE.Scene): THREE.Group {
  const group = new THREE.Group()
  scene.add(group)

  // ── Materials — all DLC black with gold accents ──────────────────────────
  const dlcBody     = new THREE.MeshStandardMaterial({ color: 0x111213, metalness: 0.68, roughness: 0.22 })
  const dlcPolished = new THREE.MeshStandardMaterial({ color: 0x1c1e20, metalness: 0.90, roughness: 0.06 })
  const dlcBrushed  = new THREE.MeshStandardMaterial({ color: 0x161718, metalness: 0.72, roughness: 0.36 })
  const blackCeramic= new THREE.MeshStandardMaterial({ color: 0x080808, metalness: 0.38, roughness: 0.10 })
  const dlcEdge     = new THREE.MeshStandardMaterial({ color: 0x1a1c1e, metalness: 0.92, roughness: 0.04, side: THREE.BackSide })
  const crystalMat  = new THREE.MeshPhysicalMaterial({
    color: 0xaaccff, metalness: 0.0, roughness: 0.0,
    transmission: 0.82, thickness: 0.04, ior: 1.52,
    transparent: true, opacity: 0.18,
  } as any)
  const crystalRim  = new THREE.MeshStandardMaterial({ color: 0x282a2c, metalness: 0.92, roughness: 0.04 })
  const dialMat     = new THREE.MeshStandardMaterial({ color: 0x030303, map: buildDialTexture(), roughness: 0.18, metalness: 0.05 })

  const rotCyl = (m: THREE.Mesh) => { m.rotation.x = Math.PI / 2; return m }

  // ── Main case body ─────────────────────────────────────────────────────────
  group.add(rotCyl(new THREE.Mesh(new THREE.CylinderGeometry(1.00, 1.00, 0.28, 80), dlcBody)))
  // Inner bevel edge
  group.add(rotCyl(new THREE.Mesh(new THREE.CylinderGeometry(1.016, 1.016, 0.262, 80), dlcEdge)))
  // Polished step ring at top
  const caseTopRing = rotCyl(new THREE.Mesh(new THREE.CylinderGeometry(1.005, 0.990, 0.018, 80), dlcPolished))
  caseTopRing.position.z = 0.131; group.add(caseTopRing)

  // ── Dial face ─────────────────────────────────────────────────────────────
  const dial = new THREE.Mesh(new THREE.CircleGeometry(0.935, 80), dialMat)
  dial.position.z = 0.138; group.add(dial)

  // ── Watch hands ────────────────────────────────────────────────────────────
  const handsGroup = new THREE.Group(); handsGroup.position.z = 0.136
  buildHands(handsGroup); group.add(handsGroup)

  // ── Sapphire crystal ───────────────────────────────────────────────────────
  const crystal = rotCyl(new THREE.Mesh(new THREE.CylinderGeometry(0.935, 0.935, 0.020, 80), crystalMat))
  crystal.position.z = 0.158; group.add(crystal)
  // Crystal rim (polished edge)
  const cRim = rotCyl(new THREE.Mesh(new THREE.CylinderGeometry(0.970, 0.942, 0.032, 80, 1, true), crystalRim))
  cRim.position.z = 0.150; group.add(cRim)
  // Crystal top highlight (subtle reflection)
  const cTop = rotCyl(new THREE.Mesh(new THREE.CylinderGeometry(0.932, 0.932, 0.002, 80), dlcPolished))
  cTop.position.z = 0.169; group.add(cTop)

  // ── Bezel ring ─────────────────────────────────────────────────────────────
  // Outer wall
  const bezelOuter = rotCyl(new THREE.Mesh(new THREE.CylinderGeometry(1.145, 1.145, 0.172, 80), blackCeramic))
  bezelOuter.position.z = 0.052; group.add(bezelOuter)
  // Tapered top surface
  const bezelTop = rotCyl(new THREE.Mesh(new THREE.CylinderGeometry(0.978, 1.145, 0.042, 80), blackCeramic))
  bezelTop.position.z = 0.138; group.add(bezelTop)
  // Bezel texture overlay
  const bezelTexMat = new THREE.MeshStandardMaterial({
    color: 0x0a0a0a, metalness: 0.22, roughness: 0.10,
    map: buildBezelTexture(),
  })
  const bezelTexRing = rotCyl(new THREE.Mesh(new THREE.CylinderGeometry(1.148, 1.148, 0.155, 80, 1, true), bezelTexMat))
  bezelTexRing.position.z = 0.055; group.add(bezelTexRing)
  // Steel base ring under bezel
  const bezelBase = rotCyl(new THREE.Mesh(new THREE.CylinderGeometry(1.145, 1.002, 0.042, 80), dlcPolished))
  bezelBase.position.z = -0.028; group.add(bezelBase)
  // Bezel inner polished chamfer
  const bezelChamfer = rotCyl(new THREE.Mesh(new THREE.CylinderGeometry(1.002, 1.018, 0.028, 80), dlcPolished))
  bezelChamfer.position.z = -0.006; group.add(bezelChamfer)

  // ── Case lugs — more defined, DLC black ────────────────────────────────────
  const lugPositions: [number, number, number, number][] = [
    [-0.620,  0.940, -15,  0],
    [ 0.620,  0.940,  15,  0],
    [-0.620, -0.940, -15,  0],
    [ 0.620, -0.940,  15,  0],
  ]
  lugPositions.forEach(([x, y]) => {
    // Main lug body
    const lug = new THREE.Mesh(new THREE.BoxGeometry(0.248, 0.320, 0.200), dlcBody)
    lug.position.set(x, y, 0); group.add(lug)
    // Polished inner edge
    const lugInner = new THREE.Mesh(new THREE.BoxGeometry(0.248, 0.320, 0.185), dlcEdge)
    lugInner.position.set(x, y, 0); group.add(lugInner)
    // Polished top face
    const lugTop = new THREE.Mesh(new THREE.BoxGeometry(0.236, 0.308, 0.012), dlcPolished)
    lugTop.position.set(x, y, 0.098); group.add(lugTop)
  })

  // Lug spring bar holes (polished circles on side of lugs at strap ends)
  ;[ 0.935,  -0.935].forEach(y => {
    ;[-0.742, 0.742].forEach(x => {
      const sb = rotCyl(new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.012, 12), dlcPolished))
      sb.position.set(x, y, 0); group.add(sb)
    })
  })

  // ── Crown — DLC with knurling ──────────────────────────────────────────────
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.056, 0.230, 28), dlcBody)
  crown.rotation.z = Math.PI / 2; crown.position.set(1.130, 0, 0); group.add(crown)
  // Knurling rings
  for (let i = -3; i <= 3; i++) {
    const kr = new THREE.Mesh(new THREE.TorusGeometry(0.060, 0.007, 7, 28), dlcBrushed)
    kr.rotation.y = Math.PI / 2; kr.position.set(1.130, 0, i * 0.030); group.add(kr)
  }
  // Crown shoulder
  const crownShoulderA = new THREE.Mesh(new THREE.CylinderGeometry(0.074, 0.074, 0.042, 24), dlcPolished)
  crownShoulderA.rotation.z = Math.PI / 2; crownShoulderA.position.set(1.032, 0, 0); group.add(crownShoulderA)
  // Crown tip cap
  const crownTip = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.056, 0.016, 24), dlcPolished)
  crownTip.rotation.z = Math.PI / 2; crownTip.position.set(1.248, 0, 0); group.add(crownTip)

  // ── Case back ──────────────────────────────────────────────────────────────
  group.add(rotCyl(new THREE.Mesh(new THREE.CylinderGeometry(0.985, 0.985, 0.024, 80), dlcBrushed)))
  const cbStep = rotCyl(new THREE.Mesh(new THREE.CylinderGeometry(1.002, 1.002, 0.016, 80), dlcPolished))
  cbStep.position.z = -0.144; group.add(cbStep)
  // Rotor sensor bump
  const sensor = rotCyl(new THREE.Mesh(new THREE.CylinderGeometry(0.225, 0.225, 0.028, 44), dlcBrushed))
  sensor.position.z = -0.152; group.add(sensor)
  // Engraving ring
  const engrave = rotCyl(new THREE.Mesh(new THREE.CylinderGeometry(0.810, 0.810, 0.006, 80, 1, true),
    new THREE.MeshStandardMaterial({ color: 0x444444, roughness: 0.9 })))
  engrave.position.z = -0.146; group.add(engrave)

  // ── Oyster bracelet ─────────────────────────────────────────────────────────
  buildBraceletRow(group,  1, dlcPolished, dlcBrushed)
  buildBraceletRow(group, -1, dlcPolished, dlcBrushed)

  // ── Subtle dial glow ────────────────────────────────────────────────────────
  const glow = new THREE.PointLight(0x88cc66, 0.55, 3.0, 2)
  glow.position.set(0, 0, 1.1); group.add(glow)

  return group
}

// ─────────────────────────────────────────────────────────────────────────────
// Scene + Lighting — dramatic metallic look
// ─────────────────────────────────────────────────────────────────────────────
function buildScene() {
  const scene = new THREE.Scene()

  // Ambient — low, let directional lights do the work
  scene.add(new THREE.AmbientLight(0xffffff, 0.28))

  const lights: [number, number, number, number, number][] = [
    // Strong key — top-left-front (creates bright edge highlight on case)
    [-3.5,  6.0,  7.0,   7.0, 0xfff8ee],
    // Secondary key — top-right-front (fill the face)
    [ 4.5,  4.5,  6.5,   4.5, 0xffffff],
    // Blue-cool rim from left
    [-6.0, -0.5,  3.5,   2.0, 0x99bbff],
    // Warm fill bottom-right
    [ 3.5, -3.5,  4.0,   1.4, 0xffddbb],
    // Back-top rim light (edges pop)
    [-1.5,  5.0, -5.0,   1.0, 0xffffff],
    // Direct front (keep face readable)
    [ 0.0,  0.0,  8.5,   1.4, 0xffffff],
    // Gold warm accent from right
    [ 6.0,  1.0,  2.0,   1.8, 0xffeebb],
  ]
  lights.forEach(([x, y, z, intensity, color]) => {
    const l = new THREE.DirectionalLight(color, intensity)
    l.position.set(x, y, z); scene.add(l)
  })

  const watchGroup = buildWatch(scene)
  return { scene, watchGroup }
}

// ─────────────────────────────────────────────────────────────────────────────
// Component
// ─────────────────────────────────────────────────────────────────────────────
export default function WatchScene() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current; if (!el) return
    const W = window.innerWidth, H = window.innerHeight

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(W, H)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.20
    renderer.domElement.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;display:block;cursor:grab;'
    el.appendChild(renderer.domElement)

    const camera = new THREE.PerspectiveCamera(36, W / H, 0.1, 100)
    camera.position.set(0, 0, 5.2)

    const { scene, watchGroup } = buildScene()

    let isDragging = false, prevX = 0, prevY = 0, velX = 0, velY = 0
    let rotX = 0.12, rotY = -0.22
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t

    const onDown = (e: PointerEvent) => {
      isDragging = true; prevX = e.clientX; prevY = e.clientY; velX = 0; velY = 0
      renderer.domElement.style.cursor = 'grabbing'
      renderer.domElement.setPointerCapture(e.pointerId)
    }
    const onMove = (e: PointerEvent) => {
      if (!isDragging) return
      velY = (e.clientX - prevX) * 0.014
      velX = (e.clientY - prevY) * 0.010
      rotY += velY; rotX += velX
      rotX = Math.max(-Math.PI * 0.65, Math.min(Math.PI * 0.65, rotX))
      prevX = e.clientX; prevY = e.clientY
    }
    const onUp = () => { isDragging = false; renderer.domElement.style.cursor = 'grab' }

    renderer.domElement.addEventListener('pointerdown',  onDown)
    renderer.domElement.addEventListener('pointermove',  onMove)
    renderer.domElement.addEventListener('pointerup',    onUp)
    renderer.domElement.addEventListener('pointerleave', onUp)

    const onResize = () => {
      const nW = window.innerWidth, nH = window.innerHeight
      camera.aspect = nW / nH; camera.updateProjectionMatrix(); renderer.setSize(nW, nH)
    }
    window.addEventListener('resize', onResize)

    const start = Date.now(); let raf: number
    const tick = () => {
      raf = requestAnimationFrame(tick)
      const t = (Date.now() - start) / 1000

      if (!isDragging) {
        rotY += velY; rotX += velX
        velY *= 0.91; velX *= 0.91
        rotX = Math.max(-Math.PI * 0.65, Math.min(Math.PI * 0.65, rotX))
      }

      watchGroup.position.y = Math.sin(t * 0.55) * 0.055
      watchGroup.rotation.x = lerp(watchGroup.rotation.x, rotX, 0.10)
      watchGroup.rotation.y = lerp(watchGroup.rotation.y, rotY, 0.10)

      renderer.render(scene, camera)
    }
    tick()

    return () => {
      cancelAnimationFrame(raf); window.removeEventListener('resize', onResize)
      renderer.domElement.removeEventListener('pointerdown',  onDown)
      renderer.domElement.removeEventListener('pointermove',  onMove)
      renderer.domElement.removeEventListener('pointerup',    onUp)
      renderer.domElement.removeEventListener('pointerleave', onUp)
      renderer.dispose()
      if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={ref} style={{ position: 'absolute', inset: 0 }} />
}
