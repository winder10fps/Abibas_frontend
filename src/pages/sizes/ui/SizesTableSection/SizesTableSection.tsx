import { CustomTable, SepparatorLine, Text } from '@/shared/ui'
import './SizesTableSection.css'

const tableHead: string[] = ['размер', 'грудь', 'талия', 'бедра']

const tableBody: string[][] = [
  ['XS', '84–89', '68–73', '84–89'],
  ['S', '90–95', '74–79', '90–95'],
  ['M', '96–101', '80–85', '96–101'],
  ['L', '102–107', '86–91', '102–107'],
  ['XL', '108–113', '92–97', '108–113'],
  ['XXL', '114–119', '98–103', '114–119'],
]

export const SizesTableSection = () => {
  return (
    <section className="sizes-table">
      <div className="sizes-table-top">
        <div className="sizes-table__table">
          <CustomTable tableHead={tableHead} tableBody={tableBody} />
          <Text size='mini' color='foreground'>Сомневаетесь в размере? Выберите меньший размер для более плотной посадки или больший размер для большей свободы.</Text>
        </div>

        <div className="sizes-table__instructions">
          <Text color='accent' size='mini'>ИЗМЕРЬТЕ</Text>
          <div className="sizes-table__instruction">
            <Text>01 / ГРУДЬ</Text>
            <Text size='mini' color='foreground'>Оберните измерительную ленту вокруг самой широкой части груди, держа ее ровно.</Text>
          </div>
          <div className="sizes-table__instruction">
            <Text>02 / ТАЛИЯ</Text>
            <Text size='mini' color='foreground'>Измерьте обхват талии по естественной линии, не натягивая измерительную ленту.</Text>
          </div>
          <div className="sizes-table__instruction">
            <Text>03 / БЕДРА</Text>
            <Text size='mini' color='foreground'>Встаньте, поставив ноги вместе, и измерьте обхват самой широкой части бедер.</Text>
          </div>
          <SepparatorLine />
          <Text size='mini' color='foreground'>Используйте мягкую ленту. Расслабьтесь. Держите ленту параллельно полу.</Text>
        </div>
      </div>
    </section>
  )
}