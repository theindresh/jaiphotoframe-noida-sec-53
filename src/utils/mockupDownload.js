/**
 * Render and download a clean PNG mockup of the customer's custom design.
 */
function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    if (!src.startsWith('blob:') && !src.startsWith('data:')) {
      img.crossOrigin = 'anonymous'
    }
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

function drawCoverImage(ctx, img, x, y, w, h) {
  const imgRatio = img.width / img.height
  const boxRatio = w / h
  let sx = 0
  let sy = 0
  let sw = img.width
  let sh = img.height
  if (imgRatio > boxRatio) {
    sw = img.height * boxRatio
    sx = (img.width - sw) / 2
  } else {
    sh = img.width / boxRatio
    sy = (img.height - sh) / 2
  }
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h)
}

export async function downloadDesignMockup({
  designMode,
  wallColor = '#F4EFE6',
  frameColor = '#422414',
  matteColor = '#FAF8F4',
  textColor = '#1F1F1F',
  inscription = '',
  imageUrls = [],
  collageLayoutId = '4-grid',
  subtitle = 'Jai Photo Frame • Noida Sector 53',
}) {
  const canvas = document.createElement('canvas')
  canvas.width = 900
  canvas.height = 960
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  // Wall background
  ctx.fillStyle = wallColor
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  // Drop shadow for frame/product
  ctx.save()
  ctx.shadowColor = 'rgba(0,0,0,0.28)'
  ctx.shadowBlur = 32
  ctx.shadowOffsetY = 18

  if (designMode === 'mug') {
    // Mug silhouette
    ctx.fillStyle = frameColor
    ctx.beginPath()
    ctx.roundRect(220, 210, 420, 480, 28)
    ctx.fill()
    ctx.restore()

    // Mug handle
    ctx.strokeStyle = frameColor
    ctx.lineWidth = 36
    ctx.beginPath()
    ctx.arc(650, 440, 95, -Math.PI / 2.2, Math.PI / 2.2)
    ctx.stroke()

    if (imageUrls[0]) {
      try {
        const img = await loadImage(imageUrls[0])
        ctx.save()
        ctx.beginPath()
        ctx.roundRect(265, 270, 330, 320, 14)
        ctx.clip()
        drawCoverImage(ctx, img, 265, 270, 330, 320)
        ctx.restore()
      } catch {
        // Skip if external image blocks CORS
      }
    }
    if (inscription && inscription.trim()) {
      ctx.fillStyle = textColor
      ctx.font = 'bold 26px sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(inscription.trim(), 430, 645, 360)
    }
  } else if (designMode === 'cover') {
    // Phone case silhouette
    ctx.fillStyle = frameColor
    ctx.beginPath()
    ctx.roundRect(275, 130, 350, 680, 48)
    ctx.fill()
    ctx.restore()

    if (imageUrls[0]) {
      try {
        const img = await loadImage(imageUrls[0])
        ctx.save()
        ctx.beginPath()
        ctx.roundRect(290, 145, 320, 650, 38)
        ctx.clip()
        drawCoverImage(ctx, img, 290, 145, 320, 650)
        ctx.restore()
      } catch {
        // Ignore CORS
      }
    }
    // Camera island cutout
    ctx.fillStyle = '#141312'
    ctx.beginPath()
    ctx.roundRect(312, 168, 110, 118, 22)
    ctx.fill()

    if (inscription) {
      ctx.fillStyle = 'rgba(255,255,255,0.92)'
      ctx.font = 'bold 22px sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(inscription, 450, 760, 290)
    }
  } else {
    // Frame + Matte
    ctx.fillStyle = frameColor
    ctx.beginPath()
    ctx.roundRect(120, 110, 660, 680, 18)
    ctx.fill()
    ctx.restore()

    ctx.fillStyle = matteColor
    ctx.beginPath()
    ctx.roundRect(160, 150, 580, 600, 8)
    ctx.fill()

    const px = 200
    const py = 190
    const pw = 500
    const ph = 460
    const gap = 14

    if (designMode === 'collage') {
      const slots = []
      if (collageLayoutId === '2-split') {
        const w = (pw - gap) / 2
        slots.push([px, py, w, ph], [px + w + gap, py, w, ph])
      } else if (collageLayoutId === '3-story') {
        const w = (pw - gap) / 2
        const h = (ph - gap) / 2
        slots.push([px, py, w, ph], [px + w + gap, py, w, h], [px + w + gap, py + h + gap, w, h])
      } else if (collageLayoutId === '6-family') {
        const w = (pw - gap * 2) / 3
        const h = (ph - gap) / 2
        for (let r = 0; r < 2; r += 1) {
          for (let c = 0; c < 3; c += 1) {
            slots.push([px + c * (w + gap), py + r * (h + gap), w, h])
          }
        }
      } else {
        const w = (pw - gap) / 2
        const h = (ph - gap) / 2
        for (let r = 0; r < 2; r += 1) {
          for (let c = 0; c < 2; c += 1) {
            slots.push([px + c * (w + gap), py + r * (h + gap), w, h])
          }
        }
      }

      for (let i = 0; i < slots.length; i += 1) {
        const [sx, sy, sw, sh] = slots[i]
        ctx.fillStyle = '#E7E5E4'
        ctx.fillRect(sx, sy, sw, sh)
        const url = imageUrls[i]
        if (url) {
          try {
            const img = await loadImage(url)
            drawCoverImage(ctx, img, sx, sy, sw, sh)
          } catch {
            // Skip external CORS block
          }
        }
      }
    } else if (imageUrls[0]) {
      try {
        const img = await loadImage(imageUrls[0])
        drawCoverImage(ctx, img, px, py, pw, ph)
      } catch {
        ctx.fillStyle = '#D6D3D1'
        ctx.fillRect(px, py, pw, ph)
      }
    }

    if (inscription && inscription.trim()) {
      ctx.fillStyle = textColor
      ctx.font = 'bold 26px serif'
      ctx.textAlign = 'center'
      ctx.fillText(inscription.trim(), 450, 710, 520)
    }
  }

  // Footer watermark
  ctx.fillStyle = '#78716C'
  ctx.font = '600 18px sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText(subtitle, 450, 895)

  const link = document.createElement('a')
  link.download = `jai-photo-frame-${designMode}-mockup.png`
  link.href = canvas.toDataURL('image/png')
  link.click()
}
