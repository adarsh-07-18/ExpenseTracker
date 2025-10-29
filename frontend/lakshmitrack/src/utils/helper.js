import moment from "moment";

export const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+/;
    return regex.test(email);
}
// /^[^\s@]+@[^\s@]+\.[^\s@]+$/ checks:
// at least one non-space, non-@ character before @
// then an @
// then at least one non-space, non-@ character
// then a dot .
// then again at least one non-space, non-@ character

export const getInitials = (name) =>{
    if(!name) return "";

    const words = name.split(" ");
    let initals = "";

    for(let i = 0; i < Math.min(words.length, 2); i++){
        initals += words[i][0]
    }
    return initals.toUpperCase()
}


export const addThousandsSeparator = (num) => {
  if (num == null || isNaN(num)) return "";

  // Convert to string and remove existing ₹ or $ or commas if present
  num = num.toString().replace(/[₹$,]/g, "");

  const integerPart = Math.round(num).toString();

  // Apply Indian comma format
  const lastThree = integerPart.slice(-3);
  const otherNumbers = integerPart.slice(0, -3);
  const formattedInteger =
    otherNumbers !== ''
      ? otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + lastThree
      : lastThree;

  // Finally add ₹ symbol only once
  return `₹${formattedInteger}`;
};

// prepareExpenseBarChartData.js
export const prepareExpenseBarChartData = (data = []) => {
  const last30Days = moment().subtract(30, "days");

  return data
    .filter(item => moment(item.date).isSameOrAfter(last30Days))
    .sort((a,b) => new Date(a.date) - new Date(b.date))
    .map(item => ({
      month: moment(item.date).format("Do MMM"), // xAxis key
      amount: parseFloat(item.amount || 0),
      source: item.category || "Unknown"
    }));
};

export const prepareIncomeBarChartData = (data = []) =>{
  const sortedData = [...data].sort((a,b) => new Date(a.date) - new Date(b.date))

  const chartData = sortedData.map((item) => ({
    month : moment(item?.date).format('Do MMM'),
    amount : item?.amount,
    source : item?.source
  }))

  return chartData
}

export const prepareExpenseLineChartData = (data = []) => {
  const sortedData = [...data].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );

  const chartData = sortedData.map((item) => ({
    month: moment(item?.date).format("Do MMM"),
    amount: parseFloat(item?.amount || 0), // ✅ convert to number
    category: item?.category || "Unknown",
  }));

  return chartData;
};
