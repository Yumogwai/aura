import { toPng } from 'html-to-image'

async function toBlob(node: HTMLElement): Promise<Blob> {
  // Wait for web fonts so the serif renders in the exported image, not a fallback.
  if (document.fonts?.ready) await document.fonts.ready
  const dataUrl = await toPng(node, { pixelRatio: 2, cacheBust: true })
  const res = await fetch(dataUrl)
  return res.blob()
}

function saveBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

export async function downloadCard(node: HTMLElement, filename = 'my-aura.png'): Promise<void> {
  saveBlob(await toBlob(node), filename)
}

export async function shareCard(node: HTMLElement): Promise<void> {
  const blob = await toBlob(node)
  const file = new File([blob], 'my-aura.png', { type: 'image/png' })

  if (navigator.canShare?.({ files: [file] }) && navigator.share) {
    try {
      await navigator.share({
        files: [file],
        title: 'My Aura',
        text: 'I got my aura. Find yours.',
      })
      return
    } catch (err) {
      // User dismissed the share sheet — that's fine, don't fall through to a download.
      if ((err as Error).name === 'AbortError') return
    }
  }

  saveBlob(blob, 'my-aura.png')
}
