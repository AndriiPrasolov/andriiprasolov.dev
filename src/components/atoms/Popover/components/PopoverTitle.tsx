import { Popover as PopoverPrimitive } from '@base-ui/react/popover'
import { cn } from 'cn'

export const PopoverTitle = ({ className, ...props }: PopoverPrimitive.Title.Props) => {
  return (
    <PopoverPrimitive.Title
      data-slot="popover-title"
      className={cn('text-base font-medium', className)}
      {...props}
    />
  )
}
