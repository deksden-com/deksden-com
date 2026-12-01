export const COURSE_IMAGE_PREFIX = '/course-assets/images'

export function courseHref(accessKey: string, subPath = ''): string {
  const normalized = subPath.startsWith('/')
    ? subPath
    : subPath
      ? `/${subPath}`
      : ''
  return `/course/${accessKey}${normalized}`
}

export function coursePdfHref(accessKey: string): string {
  return `/course/${accessKey}/handbook`
}
