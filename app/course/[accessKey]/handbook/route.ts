import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { isValidAccessKey } from '../../_lib/auth.server'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ accessKey: string }> }
) {
  const { accessKey } = await params
  if (!isValidAccessKey(accessKey)) {
    return new Response('Not Found', {
      status: 404,
      headers: {
        'X-Robots-Tag': 'noindex, nofollow, noarchive'
      }
    })
  }

  const pdfPath = path.join(
    process.cwd(),
    'app/course/_assets/ai-agents-handbook.pdf'
  )

  try {
    const buffer = await readFile(pdfPath)
    return new Response(buffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="ai-agents-handbook.pdf"',
        'Cache-Control': 'private, no-store',
        'X-Robots-Tag': 'noindex, nofollow, noarchive'
      }
    })
  } catch {
    return new Response('Not Found', {
      status: 404,
      headers: {
        'X-Robots-Tag': 'noindex, nofollow, noarchive'
      }
    })
  }
}
