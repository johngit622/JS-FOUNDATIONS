function primeNum() {
  let count = 0;

  for (let num = 2; num <= 50; num++) {
    let isPrime = true;
    for (let i = 2; i <= Math.sqrt(num); i++) {
      if (num % i === 0) {
        isPrime = false;
        break;
      }
    }

    if (isPrime) {
      console.log(num);
      count++;
    }
  }

  console.log(`Total prime numbers found: ${count}`);
}
