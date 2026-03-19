import { HTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'error' | 'info'
}

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
          {
            'bg-[#262626] text-[#a3a3a3]': variant === 'default',
            'bg-[#14b8a6]/10 text-[#14b8a6]': variant === 'primary',
            'bg-[#22c55e]/10 text-[#22c55e]': variant === 'success',
            'bg-[#f59e0b]/10 text-[#f59e0b]': variant === 'warning',
            'bg-[#ef4444]/10 text-[#ef4444]': variant === 'error',
            'bg-[#6366f1]/10 text-[#6366f1]': variant === 'info',
          },
          className
        )}
        {...props}
      />
    )
  }
)
Badge.displayName = 'Badge'

export { Badge }
