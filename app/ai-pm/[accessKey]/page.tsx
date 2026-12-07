import { notFound } from 'next/navigation'
import { CourseBlueprint } from '../_components/course-blueprint'
import { isValidAiPmKey } from '../_lib/auth.server'

export const dynamic = 'force-dynamic'

export default async function AiPmKeyPage({
  params
}: {
  params: Promise<{ accessKey: string }>
}) {
  const { accessKey } = await params
  if (!isValidAiPmKey(accessKey)) {
    notFound()
  }

  return <CourseBlueprint />
}
