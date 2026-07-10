import { cn } from '@/lib/utils'

type Props = {
  className?: string
  variant?: 'light' | 'dark'
}

export function Logo({ className, variant = 'dark' }: Props) {
  return (
    <span
      className={cn(
        'font-logo font-semibold text-[1.05rem] leading-tight tracking-tight md:text-[1.35rem]',
        variant === 'light' ? 'text-white' : 'text-stone-900',
        className
      )}
    >
      Inmobiliaria{' '}
      <span className={variant === 'light' ? 'text-gold' : 'text-brand-green'}>ByA</span>
    </span>
  )
}
