import { getPayload } from 'payload'
import config from '@payload-config'

export async function getHeaderData() {
  const payload = await getPayload({ config })
  const headerData = await payload.findGlobal({
    slug: 'header',
  })
  return headerData
}
