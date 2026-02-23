export default function handler(req, res) {
  const { limit = 50000 } = req.query;
  const max = parseInt(limit);

  const startTime = Date.now();

  function isPrime(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
      if (num % i === 0) return false;
    }
    return true;
  }

  const primes = [];
  for (let i = 2; i <= max; i++) {
    if (isPrime(i)) primes.push(i);
  }

  const endTime = Date.now();

  res.status(200).json({
    message: "Processing complete 🚀",
    limit: max,
    primeCount: primes.length,
    timeTakenMs: endTime - startTime
  });
}