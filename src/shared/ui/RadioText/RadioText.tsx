import type { ComponentPropsWithRef } from "react"
import { Text } from "../Text/Text"
import './RadioText.css'

type RadioTextProps = ComponentPropsWithRef<'input'> & {
  label: string
}

export const RadioText = ({
  id,
  ref,
  label,
  className,
  ...props
}: RadioTextProps) => {
  return (
    <label
      htmlFor={id}
      className={`radio-text ${className}`}
    >
      <input
        id={id}
        ref={ref}
        type='radio'
        className='radio-text-native'
        {...props}
      />
      {label &&
        <Text
          color='foreground'
          size='default'
          className='radio-text-label'
        >
          {label}
        </Text>
      }
    </label>
  )
}