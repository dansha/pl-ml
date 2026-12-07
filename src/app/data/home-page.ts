import { getPayload } from 'payload'
import config from '@payload-config'

export async function getChannelsData() {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'channels',
    sort: 'id',
  })
  return docs
}
