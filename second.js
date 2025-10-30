for (let num = 2; num < 237; num++) {
  let isPrime = true;

  // בדיקה עד השורש של המספר
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      isPrime = false;
      break;
    }
  }

  if (isPrime) {
    console.log(num);
  }
}
