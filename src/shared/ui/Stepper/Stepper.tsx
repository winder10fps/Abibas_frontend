import { Text } from '@/shared/ui'
import './Stepper.css'
import type { ComponentPropsWithRef } from 'react'

type StepperProps = ComponentPropsWithRef<'div'> & {
  quantity: number
  maxQuantity: number
  minQuantity: number 
  onIncrease: () => void
  onDecrease: () => void
}

export const Stepper = ({
  quantity,
  maxQuantity,
  onIncrease,
  onDecrease,
  className,
  minQuantity
}: StepperProps) => {
  return (
    <div
      className={`stepper ${className}`}
      onClick={(e) => e.stopPropagation()}
    >
      <button
        className='stepper-button'
        onClick={() => onDecrease()}
        disabled={quantity <= minQuantity}
      >
        <Text color='light' size='big'>−</Text>
      </button>
      <Text color='light' size='default'>
        {quantity}
      </Text>
      <button
        className='stepper-button'
        onClick={() => onIncrease()}
        disabled={quantity >= maxQuantity}
      >
        <Text color='light' size='big'>+</Text>
      </button>
    </div>
  )
}