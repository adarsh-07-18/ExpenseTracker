import React, { useEffect, useState } from 'react';
import { prepareExpenseLineChartData } from '../../utils/helper';
import CustomLineChart from '../Cards/CustomLineChart';
import { LuPlus } from 'react-icons/lu';

const ExpenseOverview = ({ transactions, onAddExpense }) => {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const result = prepareExpenseLineChartData(transactions);
    console.log("Chart Data:", result); // ✅ Debug
    setChartData([...result]);
  }, [transactions]);

  return (
    <div className='card'>
      <div className='flex items-center justify-between'>
        <div>
          <h5 className='text-lg'>Expense Overview</h5>
          <p className='text-xs text-gray-400 mt-0.5'>
            Track your spending trends over time and gain insights
          </p>
        </div>

        <button className='add-btn' onClick={onAddExpense}>
          <LuPlus className='text-lg' />
          Add Expense
        </button>
      </div>

      <div className='mt-10'>
        <CustomLineChart data={chartData.length ? chartData : [{ month: '', amount: 0, category: '' }]} />
      </div>
    </div>
  );
};

export default ExpenseOverview;
