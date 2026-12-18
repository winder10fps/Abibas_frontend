import { validateField } from "@/shared/lib"
import type { OrderUserInfo } from "./types"

export type OrderErrors = {
  region?: string
  city?: string
  street?: string
  streetNumber?: string
  apartmentNumber?: string
  delivery?: string
  creditCardNumber?: string
  cardExpired?: string
  cvv?: string
}

export const validateOrderForm = (fields: OrderUserInfo) => {
  const errors: OrderErrors = {}

  const regionError = validateField('region', fields.region)
  if (regionError) errors.region = regionError

  const cityError = validateField('city', fields.city)
  if (cityError) errors.city = cityError

  const streetError = validateField('name', fields.street)
  if (streetError) errors.street = streetError

  const streetNumberError = validateField('numberAndLetters', fields.streetNumber)
  if (streetNumberError) errors.streetNumber = streetNumberError

  const apartmentNumberError = validateField('numberAndLetters', fields.apartmentNumber)
  if (apartmentNumberError) errors.apartmentNumber = apartmentNumberError

  const creditCardError = validateField('cardNumber', fields.creditCardNumber)
  if (creditCardError) errors.creditCardNumber = creditCardError

  const cardExpiredError = validateField('mmyy', fields.cardExpired)
  if (cardExpiredError) errors.cardExpired = cardExpiredError

  const cvvError = validateField('cvv', fields.cvv)
  if (cvvError) errors.cvv = cvvError

  return errors
}