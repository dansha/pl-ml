import { cn } from '@/utils/cn'
import { DynamicIcon, IconName } from 'lucide-react/dynamic'
import { ToastAction } from '../ToastProvider'

interface ChannelBoxProps {
  href: string
  toastMessage: string
  iconName: string
  iconBackgroundColor: string
  caption: string
  badgeText: string
  subCaption: string
  description: string
}

export default function ChannelBox({
  href,
  toastMessage,
  iconName,
  iconBackgroundColor,
  caption,
  badgeText,
  subCaption,
  description,
}: ChannelBoxProps) {
  return (
    <ToastAction
      href={href}
      message={toastMessage}
      className="group block rounded-xl bg-surface-container-low hover:bg-surface-container p-space-md transition-all border border-transparent hover:border-outline-variant/60"
    >
      <div className="flex items-start gap-3.5">
        {/* <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#dcfce7] text-[#15803d]">  */}
        <div
          className={cn(
            'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl  text-[#15803d]',
            iconBackgroundColor,
          )}
        >
          <DynamicIcon name={iconName as IconName} className="h-4.5 w-4.5 stroke-[2.2]" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className="text-label-lg font-semibold text-on-surface group-hover:text-primary transition-colors">
              {caption}
            </span>
            <span className="text-label-md rounded-md  px-2 py-0.5 font-semibold ">
              {badgeText}
            </span>
          </div>
          <div className="text-label-md font-semibold text-on-surface mt-0.5">{subCaption}</div>
          <p className="text-body-sm text-on-surface-variant mt-1">{description}</p>
        </div>
      </div>
    </ToastAction>
  )
}
