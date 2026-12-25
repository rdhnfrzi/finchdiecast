export type Variant = 'primary' | 'secondary' | 'light'

const BASE =
  'inline-flex items-center justify-center gap-2.5 rounded-[10px] font-medium leading-none whitespace-nowrap transition-[background-color,color,box-shadow,transform] duration-150 ease-(--ease-out) active:scale-[0.98]'

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-ink text-paper hover:bg-[#33312d]',
  secondary: 'bg-transparent text-ink shadow-[inset_0_0_0_1px_rgba(26,25,23,0.18)] hover:bg-sweep',
  light: 'bg-on-night text-ink hover:bg-white',
}

export function buttonClass(variant: Variant = 'primary', size: 'md' | 'sm' = 'md') {
  return `${BASE} ${VARIANTS[variant]} ${size === 'md' ? 'h-12 px-5 text-[15px]' : 'h-10 px-4 text-[14px]'}`
}
