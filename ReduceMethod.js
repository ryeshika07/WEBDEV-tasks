/*array.reduce((accumulator, currentValue) => {
  // Perform some operation on the accumulator and currentValue
  return accumulator + currentValue; // Example: summing up the values
}, initialValue); // initialValue is optional, it can be set to 0 for summing*/


const numbers = [1, 3, 2, 4, 5];
const max = numbers.reduce((acc, num) => {
    if (num > acc) {
        return num;
    }else {
        return acc;
    }
},0);
console.log("Maximum number:", max);