import { cn } from '@/lib/utils'

type Props = {
  className?: string
}

export function BrandName({ className }: Props) {
  return <span className={cn('font-logo font-semibold', className)}>Inmobiliaria ByA</span>
}
