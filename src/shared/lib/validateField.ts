export type FieldType =
  | 'email'
  | 'password'
  | 'confirmPassword'
  | 'name'
  | 'phone'
  | 'cardNumber'
  | 'mmyy'
  | 'cvv'
  | 'checkbox'
  | 'city'
  | 'region'
  | 'numberAndLetters'
  | 'number'

export const validateField = (
  type: FieldType,
  value: string | boolean,
  compareValue?: string
): string | undefined => {
  if (type === 'checkbox') {
    return value ? undefined : 'Необходимо принять условия'
  }

  const strValue = String(value)
  const trimmed = strValue.trim()

  switch (type) {
    case 'region': {
      if (!trimmed) return 'Введите регион'
      if (trimmed.length < 2) return 'Название региона слишком короткое'
      return undefined
    }

    case 'city': {
      if (!trimmed) return 'Введите город'
      if (trimmed.length < 2) return 'Название города слишком короткое'
      return undefined
    }

    case 'email': {
      if (!trimmed) return 'Введите логин'
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        return 'Некорректный формат email'
      }
      return undefined
    }

    case 'password': {
      if (!strValue) return 'Введите пароль'
      if (strValue.length < 8) return 'Пароль должен быть не короче 8 символов'
      return undefined
    }

    case 'confirmPassword': {
      if (!strValue) return 'Введите пароль еще раз'
      if (strValue !== compareValue) return 'Пароли не совпадают'
      return undefined
    }

    case 'name': {
      if (!trimmed) return 'Поле не может быть пустым'
      if (trimmed.length < 2) return 'Поле должно содержать минимум 2 символа'
      if (!/^[a-zA-Zа-яА-ЯёЁ\s-]+$/.test(trimmed)) {
        return 'Имя может содержать буквы, пробел и дефис'
      }
      return undefined
    }

    case 'phone': {
      if (!trimmed) return 'Введите номер телефона'
      // только цифры для проверки длины (поддерживает +7, 8 и любой ввод с маской)
      const digits = trimmed.replace(/\D/g, '')
      if (digits.length !== 11 || !/^[78]/.test(digits)) {
        return 'Введите корректный номер телефона'
      }
      return undefined
    }

    case 'cardNumber': {
      if (!trimmed) return 'Введите номер карты'
      const digits = trimmed.replace(/\s+/g, '')
      if (!/^\d{16}$/.test(digits)) {
        return 'Номер карты должен содержать 16 цифр'
      }
      if (!isValidLuhn(digits)) {
        return 'Некорректный номер карты'
      }
      return undefined
    }

    case 'mmyy': {
      if (!trimmed) return 'Укажите срок действия'

      const match = trimmed.match(/^(0[1-9]|1[0-2])\/(\d{2})$/)

      if (!match) {
        return 'Неверный формат даты'
      }

      const month = Number(match[1])
      const year = 2000 + Number(match[2])

      const now = new Date()
      const currentYear = now.getFullYear()
      const currentMonth = now.getMonth() + 1

      if (
        year < currentYear ||
        (year === currentYear && month < currentMonth)
      ) {
        return 'Срок действия карты истёк'
      }

      return undefined
    }

    case 'number': {
      if (!trimmed) return 'Поле не может быть пустым'
      if (!/^\d+$/.test(trimmed)) {
        return 'Поле должно содержать только цифры'
      }
      return undefined
    }

    case 'numberAndLetters': {
      if (!trimmed) return 'Поле не может быть пустым'

      if (!/^\d+[А-Яа-яA-Za-z]?(?:\/\d+[А-Яа-яA-Za-z]?)?$/.test(trimmed)) {
        return 'Поле может содержать только цифры и буквы'
      }

      return undefined
    }

    default:
      return undefined
  }
}


// Проверка контрольной суммы номера карты (алгоритм Луна)
function isValidLuhn(digits: string): boolean {
  let sum = 0
  let shouldDouble = false

  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = Number(digits[i])
    if (shouldDouble) {
      digit *= 2
      if (digit > 9) digit -= 9
    }
    sum += digit
    shouldDouble = !shouldDouble
  }

  return sum % 10 === 0
}
