import { requestBloggy } from '@/lib/bloggy-notes'
import { proxyNoteMedia } from '@/lib/note-media-proxy'

export const dynamic = 'force-dynamic'

/** Only stream an attachment from this visible note. No arbitrary path, origin or headers. */
export async function GET(request: Request, { params }: { params: Promise<{ id: string; file: string }> }) {
  return proxyNoteMedia(request, await params, requestBloggy)
}

export const HEAD = GET
