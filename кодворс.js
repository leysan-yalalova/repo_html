function arithmetic(a, b, operator) {
  if (operator == "add") {
    return a + b;
  } else if (operator == "subtract") {
    return a - b;
  }
  if (operator == "multiply") {
    return a * b;
  }
  if (operator == "divide") {
    return a / b;
  }
}
console.log(arithmetic(8, 2, "subtract"));
