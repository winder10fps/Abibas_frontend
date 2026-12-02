import React, { useRef } from 'react'
import { Input } from '../Input/Input'
import './VerifyCodeInput.css'

type VerifyCodeInputProps = {
  value: string,
  onChange: (value: string) => void,
  onComplite?: (value: string) => void
  length?: number,
}

export const VerifyCodeInput = ({
  length = 6,
  value,
  onChange,
  onComplite
}: VerifyCodeInputProps) => {
  const inputRef = useRef<(HTMLInputElement | null)[]>([])

  const digits = Array.from(
    { length },
    (_, index) => value[index] ?? ''
  )

  const handleChange = (inputValue: string, index: number) => {
    const digit = inputValue.replace(/\D/g, '').slice(-1)

    const newDigits = [...digits]
    newDigits[index] = digit

    const newValue = newDigits.join('')
    onChange(newValue)

    if (digit && index < length - 1) {
      inputRef.current[index + 1]?.focus()
    }

    if (newValue.length === length && onComplite) {
      onComplite(newValue)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRef.current[index - 1]?.focus()
    }
  }

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault()

    const pasted = e.clipboardData
      .getData('text')
      .replace(/\D/g, '')
      .slice(0, length)

    onChange(pasted)

    const nextIndex = Math.min(pasted.length, length - 1)
    inputRef.current[nextIndex]?.focus()

    if (pasted.length === length) {
      onComplite?.(pasted)
    }
  }


  return (
    <div className='verify-code-input'>
      {digits.map((digit, index) => (
        <Input
          className='verify-code-input__item'
          id={`code-input-${index}`}
          key={index}
          ref={(el) => {
            inputRef.current[index] = el
          }}
          type='text'
          value={digit}
          placeholder='—'
          inputMode='numeric'
          autoComplete='one-time-code'
          maxLength={1}
          onChange={(e) => handleChange(e.target.value, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          onPaste={handlePaste}
        />
      ))}
    </div>
  )
}