function sum(a, b) {
  return a + b;
}

function div(a, b) {
  return a / b;
}

function containsNumbers(text) {
  return /[0-9]/.test(text);
}

export default { sum, div, containsNumbers };

