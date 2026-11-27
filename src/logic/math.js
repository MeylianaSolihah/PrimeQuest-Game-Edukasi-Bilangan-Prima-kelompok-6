export function isPrime(n) {
  if (!Number.isInteger(n) || n < 2) return false;
  for (let d = 2; d <= Math.sqrt(n); d++) {
    if (n % d === 0) return false;
  }
  return true;
}

export function sieve(limit) {
  if (!Number.isInteger(limit) || limit < 2) return [];
  const prime = Array(limit + 1).fill(true);
  prime[0] = false;
  prime[1] = false;
  for (let p = 2; p * p <= limit; p++) {
    if (prime[p]) {
      for (let multiple = p * p; multiple <= limit; multiple += p) {
        prime[multiple] = false;
      }
    }
  }
  return prime.map((yes, n) => yes ? n : null).filter(n => n !== null);
}

export function primeFactors(n) {
  if (!Number.isInteger(n) || n < 2) return [];
  const factors = [];
  for (let d = 2; d <= Math.sqrt(n); d++) {
    while (n % d === 0) {
      factors.push(d);
      n /= d;
    }
  }
  if (n > 1) factors.push(n);
  return factors;
}