import { type ComponentPropsWithRef } from 'react'
import { Text } from '../Text/Text'
import './Badge.css'

type BadgeProps = ComponentPropsWithRef<'div'> & {
  textSize: 'mini' | 'micro'
}

export const Badge = ({
  textSize,
  children
}: BadgeProps) => {
  return (
    <div className='badge'>
      <Text size={textSize} color='accent'>{children}</Text>
    </div>
  )
}