import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js'

import { Pie } from 'react-chartjs-2'

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
)

function Chart({ income, expense }) {

  const data = {

    labels: ['Income', 'Expense'],

    datasets: [
      {
        data: [income, expense],
        backgroundColor: [
          '#36A2EB',
          '#FF6384'
        ]
      }
    ]
  }

  return (

    <div style={{ width: '300px' }}>

      <Pie data={data} />

    </div>

  )
}

export default Chart