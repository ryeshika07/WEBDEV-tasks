const employees=[
    { id: 1, name: "Yeshika", salary: 50000 },
    { id: 2, name: "Sushree", salary: 20000 },
    { id: 3, name: "Rahul", salary: 35000 }
];

employees.forEach(emp => console.log(emp));
employees.forEach(emp => console.log(emp.name));
employees.forEach(emp => console.log(emp.salary));

const highSalary = [];
let index = 0;
for (let i = 0; i < employees.length; i++) {
  if (employees[i].salary > 30000) {
    highSalary[index] = employees[i];
    index++;
  }
}
console.log("Employees with salary greater than 30000: ", highSalary);

// const highSalary=employees.filter(emp => emp.salary > 30000);
// console.log("Employees with salary greater than 30000: ", highSalary);

const getId=employees.find(emp => emp.id ==2);
console.log("Employee with id 2: ", getId);