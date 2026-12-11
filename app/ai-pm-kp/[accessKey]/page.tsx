import { notFound } from 'next/navigation'
import { BankKp } from '../_components/bank-kp'
import { isValidAiPmKpKey } from '../_lib/auth.server'

export const dynamic = 'force-dynamic'

export default async function AiPmKpKeyPage({
  params
}: {
  params: Promise<{ accessKey: string }>
}) {
  const { accessKey } = await params
  if (!isValidAiPmKpKey(accessKey)) {
    notFound()
  }

  return <BankKp />
}
