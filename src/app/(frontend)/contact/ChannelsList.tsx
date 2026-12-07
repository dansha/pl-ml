import ChannelBox from './ChannelBox'
import { getChannelsData } from '@/app/(frontend)/data/home-page'

export default async function ChannelsList() {
  const channelsData = await getChannelsData()

  return (
    <div className="rounded-2xl bg-surface-container-lowest p-5 sm:p-space-lg border border-surface-variant shadow-[0_2px_12px_rgba(27,27,28,0.03)]">
      <h3 className="text-headline-sm text-on-surface mb-4">Direct Channels</h3>

      <div className="space-y-3">
        {channelsData.map((channel) => (
          <ChannelBox
            key={channel.id}
            href={channel.href ?? ''}
            toastMessage={channel.toastMessage ?? ''}
            iconName={channel.iconName ?? ''}
            caption={channel.caption ?? ''}
            badgeText={channel.badgeText ?? ''}
            subCaption={channel.subCaption ?? ''}
            description={channel.description ?? ''}
            iconBackgroundColor={channel.iconBackgroundColor ?? ''}
          />
        ))}
      </div>
    </div>
  )
}
