import { ButtonHTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0a0a0a] disabled:opacity-50 disabled:cursor-not-allowed',
          {
            'bg-[#14b8a6] text-white hover:bg-[#0d9488] focus:ring-[#14b8a6]': variant === 'primary',
            'bg-[#6366f1] text-white hover:bg-[#4f46e5] focus:ring-[#6366f1]': variant === 'secondary',
            'border border-[#262626] bg-transparent hover:bg-[#171717] text-[#fafafa]': variant === 'outline',
            'bg-transparent hover:bg-[#171717] text-[#a3a3a3] hover:text-[#fafafa]': variant === 'ghost',
            'bg-[#ef4444] text-white hover:bg-[#dc2626] focus:ring-[#ef4444]': variant === 'danger',
          },
          {
            'px-3 py-1.5 text-sm': size === 'sm',
            'px-4 py-2 text-sm': size === 'md',
            'px-6 py-3 text-base': size === 'lg',
          },
          className
        )}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button }
