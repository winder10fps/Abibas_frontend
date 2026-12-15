import { Text } from '../Text/Text'
import './CustomTable.css'

type CustomTableProps = {
  tableHead: string[],
  tableBody: string[][]
}


export const CustomTable = ({ tableHead, tableBody }: CustomTableProps) => {

  if (!tableBody.every((row) => row.length === tableHead.length)) {
    throw new Error('thead.length !== tbody.rowlenght')
  }

  return (
    <table className="custom-table">
      <thead>
        <tr>
          {
            tableHead.map((el) => (
              <th>
                <Text size='mini' color='foreground'>{el}</Text>
              </th>
            ))
          }
        </tr>
      </thead>
      <tbody>
        {
          tableBody.map((row) => (
            <tr
              className={`custom-table__row ${tableBody.indexOf(row) % 2 === 0 ? '' : 'odd'}`}
            >
              {
                row.map((el) => (
                  <td>
                    <Text size='mini'>{el}</Text>
                  </td>
                ))
              }
            </tr>
          ))
        }
      </tbody>
    </table>
  )
}