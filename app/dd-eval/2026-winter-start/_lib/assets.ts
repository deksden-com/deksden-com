import fs from 'node:fs'
import path from 'node:path'

export function findWinterPublicAsset(baseName: string): string | null {
  const dir = path.join(process.cwd(), 'public', 'dd-eval-assets', '2026-winter-start')
  for (const ext of ['webp', 'png', 'jpg', 'jpeg']) {
    if (fs.existsSync(path.join(dir, `${baseName}.${ext}`))) {
      return `/dd-eval-assets/2026-winter-start/${baseName}.${ext}`
    }
  }
  return null
}
