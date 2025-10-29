import React, { useEffect, useState } from 'react'
import { prepareExpenseBarChartData } from '../../utils/helper'
import CustomBarChart from '../../components/Charts/CustomBarChart'

const Last30DaysExpenses = ({ data }) => {
  const [chartData, setChartData] = useState([])

  useEffect(() => {
    if (data && data.length > 0) {
      const result = prepareExpenseBarChartData(data)
      console.log("chartData after prepare:", result)
      setChartData([...result])
    } else {
      console.log("No expense data received:", data)
      setChartData([])
    }
  }, [data])

  if (!chartData || chartData.length === 0) {
    return (
      <div className='card col-span-1 h-[350px] flex items-center justify-center text-gray-500'>
        No expense data available
      </div>
    )
  }

  return (
    <div className='card col-span-1 h-[350px] p-4 rounded-lg shadow-md bg-white'>
      <div className='flex items-center justify-between mb-2'>
        <h5 className='text-lg font-semibold'>Last 30 Days Expenses</h5>
      </div>

      <CustomBarChart data={chartData}/>
    </div>
  )
}

export default Last30DaysExpenses
