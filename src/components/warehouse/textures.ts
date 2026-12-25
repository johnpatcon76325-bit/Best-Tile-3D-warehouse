import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from 'three'

export function makeConcreteTexture(): CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 512
  const ctx = canvas.getContext('2d')
  if (!ctx) return new CanvasTexture(canvas)

  ctx.fillStyle = '#6d7178'
  ctx.fillRect(0, 0, 512, 512)
  for (let i = 0; i < 1800; i += 1) {
    const shade = 90 + Math.floor(Math.random() * 40)
    ctx.fillStyle = `rgba(${shade}, ${shade + 2}, ${shade + 4}, 0.18)`
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 2 + Math.random() * 4, 2)
  }
  ctx.strokeStyle = 'rgba(40, 44, 50, 0.18)'
  ctx.lineWidth = 2
  for (let i = 0; i <= 8; i += 1) {
    ctx.beginPath()
    ctx.moveTo(i * 64, 0)
    ctx.lineTo(i * 64, 512)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(0, i * 64)
    ctx.lineTo(512, i * 64)
    ctx.stroke()
  }

  const texture = new CanvasTexture(canvas)
  texture.wrapS = RepeatWrapping
  texture.wrapT = RepeatWrapping
  texture.repeat.set(10, 8)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 8
  return texture
}

export function makeSignTexture(kicker: string, title: string, accent = '#d4783a'): CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  if (!ctx) return new CanvasTexture(canvas)

  ctx.fillStyle = '#121820'
  ctx.fillRect(0, 0, 1024, 256)
  ctx.fillStyle = accent
  ctx.fillRect(0, 0, 18, 256)
  ctx.fillStyle = '#8b97a8'
  ctx.font = '600 36px "IBM Plex Sans", sans-serif'
  ctx.fillText(kicker.toUpperCase(), 48, 78)
  ctx.fillStyle = '#f3f6fa'
  ctx.font = '700 64px "IBM Plex Sans", sans-serif'
  ctx.fillText(title, 48, 168)

  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 8
  return texture
}

export function makeFloorLabelTexture(label: string): CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 128
  const ctx = canvas.getContext('2d')
  if (!ctx) return new CanvasTexture(canvas)
  ctx.clearRect(0, 0, 1024, 128)
  ctx.fillStyle = 'rgba(224, 180, 35, 0.92)'
  ctx.font = '700 54px "IBM Plex Sans", sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText(label.toUpperCase(), 512, 82)
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  return texture
}
