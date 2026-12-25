import { MessageCircle } from 'lucide-react'
import type { ReactNode } from 'react'
import { buttonClass, type Variant } from '../lib/button'

/** Ikon chat dari set lucide, satu warna mengikuti teks */
export function WhatsAppIcon({ className = 'size-[18px]' }: { className?: string }) {
  return <MessageCircle className={className} strokeWidth={1.5} aria-hidden="true" />
}

interface LinkButtonProps {
  href: string
  children: ReactNode
  variant?: Variant
  size?: 'md' | 'sm'
  external?: boolean
  className?: string
  onClick?: () => void
}

export function LinkButton({ href, children, variant = 'primary', size = 'md', external = false, className = '', onClick }: LinkButtonProps) {
  return (
    <a
      href={href}
      className={`${buttonClass(variant, size)} ${className}`}
      onClick={onClick}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  )
}
