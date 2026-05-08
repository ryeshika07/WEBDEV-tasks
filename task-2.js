const calculator = (a, b, operation) => {
  switch (operation) {
    case "add":
      return a + b;

    case "subtract":
      return a - b;

    case "multiply":
      return a * b;

    case "divide":
      if (b === 0) return "Cannot divide by zero";
      return a / b;

    case "pow":
      return a**b;

    default:
      return "Invalid operation";
  }
};

console.log("\nCalculator Results:");
console.log("Add:", calculator(10, 5, "add"));
console.log("Subtract:", calculator(10, 5, "subtract"));
console.log("Multiply:", calculator(10, 5, "multiply"));
console.log("Divide:", calculator(10, 5, "divide"));
console.log("Power:", calculator(10, 5, "pow"));
