import type { ProductTechnicalDetail } from '@/entities/product'
import './ProductTechDetails.css'
import { Text } from '@/shared/ui'

type ProductTechDetailsProps = {
  productTechDetails: ProductTechnicalDetail[]
}

export const ProductTechDetails = ({ productTechDetails }: ProductTechDetailsProps) => {
  return (
    <section className='product-tech-details'>
      <h5>ТЕХНИЧЕСКИЕ ДЕТАЛИ</h5>
      <table className='product-tech-details__table'>
        <tbody>
          {
            productTechDetails.map((el) => (
              <tr key={el.sortOrder}>
                <td className='product-tech-details__left'>
                  <Text size='mini' color='foreground'>{el.name}</Text>
                </td>
                <td className='product-tech-details__right'>
                  <Text size='mini'>{el.value}</Text>
                </td>
              </tr>
            ))
          }
        </tbody>
      </table>
    </section>
  )
}
