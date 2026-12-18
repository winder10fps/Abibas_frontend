import { Input, NotifModal, Radio, SepparatorLine, Text } from '@/shared/ui'
import './OrderForm.css'
import { useState, type SubmitEvent } from 'react'
import type { OrderUserInfo } from '../../model/types'
import { validateOrderForm, type OrderErrors } from '../../model/validateOrderForm'
import { useOrder } from '../../model/useOrder'
import type { CheckoutType } from '@/widgets/checkout'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@/shared/constans'

type OrderFormProps = {
  checkout: CheckoutType | null
  setDeliveryPrice: React.Dispatch<React.SetStateAction<number>>
  setIsSubmitting: React.Dispatch<React.SetStateAction<boolean>>
}

export const OrderForm = ({
  checkout,
  setDeliveryPrice,
  setIsSubmitting
}: OrderFormProps) => {
  const { createNewOrder } = useOrder()
  const navigate = useNavigate()


  const [errors, setErrors] = useState<OrderErrors>({})
  const [formState, setFormState] = useState<OrderUserInfo>({
    region: '',
    city: '',
    street: '',
    streetNumber: '',
    apartmentNumber: '',
    delivery: '1',
    creditCardNumber: '',
    cardExpired: '',
    cvv: '',
  })


  const [modalState, setModalState] = useState({
    isOpen: false,
    message: '',
    shouldNavigate: false
  })


  const handleCreateOrder = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formErrors = validateOrderForm(formState)
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors)
      setIsSubmitting(false)
      return
    }

    const response = await createNewOrder(formState)
    const message = response.success ?
      `${response.message}. Наш курьер доставит его к двери по указанному адресу. Вы можете отслеживать историю заказов в профиле.`
      :
      response.errorMessage

    setModalState({
      isOpen: true,
      message: message,
      shouldNavigate: response.success
    })

    setIsSubmitting(false)
  }


  const handleModalClose = () => {
    setModalState({
      isOpen: false,
      message: '',
      shouldNavigate: false
    })

    if (modalState.shouldNavigate)
      navigate(ROUTES.PROFILE)
  }

  return (
    <form
      id="order-form"
      onSubmit={handleCreateOrder}>
      <div className="order-form__block">
        <h5>
          <span className='accent'>01 </span>ИНФОРМАЦИЯ О ДОСТАВКЕ
        </h5>
        <div className='order-form__input-row'>
          <Input
            id="order-region"
            label='Регион'
            placeholder='Московская обл.'
            value={formState.region}
            onChange={(e) => {
              setErrors((prev) => ({ ...prev, region: undefined }))
              setFormState((prev) => ({ ...prev, region: e.target.value }))
            }}
            errorMessage={errors.region}
          />
          <Input
            id="order-city"
            label='Город'
            placeholder='Москва'
            value={formState.city}
            onChange={(e) => {
              setErrors((prev) => ({ ...prev, city: undefined }))
              setFormState((prev) => ({ ...prev, city: e.target.value }))
            }}
            errorMessage={errors.city}
          />
        </div>
        <div className="order-form__input-row">
          <Input
            id="order-street"
            label='Улица'
            value={formState.street}
            onChange={(e) => {
              setErrors((prev) => ({ ...prev, street: undefined }))
              setFormState((prev) => ({ ...prev, street: e.target.value }))
            }}
            errorMessage={errors.street}
          />
          <Input
            id="order-streetNumber"
            label='Дом'
            value={formState.streetNumber}
            onChange={(e) => {
              setErrors((prev) => ({ ...prev, streetNumber: undefined }))
              setFormState((prev) => ({ ...prev, streetNumber: e.target.value }))
            }}
            errorMessage={errors.streetNumber}
          />
          <Input
            id="order-apartmentNumber"
            label='Квартира'
            value={formState.apartmentNumber}
            onChange={(e) => {
              setErrors((prev) => ({ ...prev, apartmentNumber: undefined }))
              setFormState((prev) => ({ ...prev, apartmentNumber: e.target.value }))
            }}
            errorMessage={errors.apartmentNumber}
          />
        </div>
      </div>

      <SepparatorLine />

      <div className="order-form__block">
        <h5>
          <span className='accent'>02 </span>СПОСОБ ДОСТАВКИ
        </h5>

        <div
          className="order-form__radio"
          onClick={() => {
            setDeliveryPrice(0)
            setFormState((prev) => ({
              ...prev,
              delivery: '1'
            }))
          }}
        >
          <Radio
            name='order-delivery'
            value='1'
            checked={formState.delivery === '1'}
          />
          <div className="order-form__radio-text">
            <Text>Стандартная доставка</Text>
            <Text color='foreground' size='mini'>3–5 рабочих дней</Text>
          </div>
          <Text
            className='order-form__radio-price'
            color='foreground'
          >
            {checkout?.deliveryTypes[0].price.toLocaleString()} ₽
          </Text>
        </div>

        <div
          className="order-form__radio"
          onClick={() => {
            setDeliveryPrice(1500)
            setFormState((prev) => ({
              ...prev,
              delivery: '2'
            }))
          }}
        >
          <Radio
            name='order-delivery'
            value='2'
            checked={formState.delivery === '2'}
          />
          <div className="order-form__radio-text">
            <Text>Быстрая доствка</Text>
            <Text color='foreground' size='mini'>1–2 рабочих дня</Text>
          </div>
          <Text
            className='order-form__radio-price'
            color='foreground'
          >
            {checkout?.deliveryTypes[1].price.toLocaleString()} ₽
          </Text>
        </div>
      </div>

      <SepparatorLine />

      <div className="order-form__block">
        <h5>
          <span className='accent'>03 </span>ОПЛАТА
        </h5>
        <Input
          id="order-creditCardNumber"
          label="Номер карты"
          placeholder='0000 0000 0000 0000'
          maxLength={19}
          value={formState.creditCardNumber}
          onChange={(e) => {
            setErrors((prev) => ({ ...prev, creditCardNumber: undefined }))

            const value = e.target.value
              .replace(/\D/g, '')
              .slice(0, 16)
              .replace(/(\d{4})(?=\d)/g, '$1 ')

            setFormState((prev) => ({
              ...prev,
              creditCardNumber: value
            }))
          }}
          errorMessage={errors.creditCardNumber}
        />
        <div className="order-form__input-row">
          <Input
            id="order-cardExpired"
            label="ММ / ГГ"
            maxLength={7}
            placeholder="ММ / ГГ"
            value={formState.cardExpired.replace('/', ' / ')}
            onChange={(e) => {
              setErrors((prev) => ({ ...prev, cardExpired: undefined }))

              const value = e.target.value
                .replace(/\D/g, '')
                .slice(0, 4)
                .replace(/^(\d{2})(\d{0,2})$/, (_, mm, yy) =>
                  yy ? `${mm}/${yy}` : mm
                )

              setFormState((prev) => ({
                ...prev,
                cardExpired: value
              }))
            }}
            errorMessage={errors.cardExpired}
          />
          <Input
            id="order-cvv"
            label='CVV'
            type='password'
            maxLength={4}
            value={formState.cvv}
            onChange={(e) => {
              setErrors((prev) => ({ ...prev, cvv: undefined }))
              setFormState((prev) => ({ ...prev, cvv: e.target.value }))
            }}
            errorMessage={errors.cvv}
          />
        </div>
        <Text size='mini' color='foreground'>Проверьте правильность реквизитов.</Text>
      </div>

      <NotifModal
        isOpen={modalState.isOpen}
        onClose={handleModalClose}
        message={modalState.message}
      />
    </form>
  )
}