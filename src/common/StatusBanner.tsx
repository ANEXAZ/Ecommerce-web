import type { Status } from './types.ts'

interface StatusBannerProps {
  status: Status | null
}

function StatusBanner({ status }: StatusBannerProps) {
  if (!status) return null
  return (
    <p className={`banner banner-${status.type}`} role="status">
      {status.message}
    </p>
  )
}

export default StatusBanner
