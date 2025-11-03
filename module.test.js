import mut from './module.js'; // MUT = Module Under Test

test('sum: 12 + 18 = 30', () => {
  expect(mut.sum(12, 18)).toBe(30);
});

test('div: 10 / 2 = 5', () => {
  expect(mut.div(10, 2)).toBe(5);
});

test('div: negatives', () => {
  expect(mut.div(-9, 3)).toBe(-3);
  expect(mut.div(9, -3)).toBe(-3);
});

test('div: floating point', () => {
  expect(mut.div(1, 4)).toBeCloseTo(0.25);
});

test('div: divide by zero -> Infinity (JS behavior)', () => {
  expect(mut.div(5, 0)).toBe(Infinity);
});

test('div: 0 / 0 -> NaN (JS behavior)', () => {
  expect(Number.isNaN(mut.div(0, 0))).toBe(true); // or: expect(mut.div(0,0)).toBeNaN()
});

// --- containsNumbers tests ---
test('containsNumbers: letters only -> false', () => {
  expect(mut.containsNumbers('abcdef')).toBe(false);
});

test('containsNumbers: has a digit -> true', () => {
  expect(mut.containsNumbers('abc1def')).toBe(true);
});

test('containsNumbers: empty string -> false', () => {
  expect(mut.containsNumbers('')).toBe(false);
});

test('containsNumbers: only spaces -> false', () => {
  expect(mut.containsNumbers('   ')).toBe(false);
});

test('containsNumbers: symbols then a digit -> true', () => {
  expect(mut.containsNumbers('-+$3.14')).toBe(true);
});

