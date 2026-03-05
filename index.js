function greet(name) {
  return `Hello, ${name}!`;
}

function add(a, b) {
  return a + b;
}

function calculate(a, b, operation) {
  return operation(a, b);
}

const multiply = (a, b) => a * b;

console.log(greet("World"));
console.log("2 + 3 =", add(2, 3));
console.log("4 * 5 =", calculate(4, 5, multiply));
