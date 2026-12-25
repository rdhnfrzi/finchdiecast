import { STATUS_LABEL, type Status } from '../data/products'

const DOT: Record<Status, string> = {
  ready: 'bg-ready',
  preorder: 'bg-po',
  sold: 'bg-sold',
}

export function StatusLabel({ status, className = '' }: { status: Status; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span className={`size-2 shrink-0 rounded-full ${DOT[status]}`} aria-hidden="true" />
      {STATUS_LABEL[status]}
    </span>
  )
}
