// function primeNumber(num) {
//     if (num <= 1) {
//         return false;
//     }
//     for (let i = 2; i <= Math.sqrt(num); i++) {
//         if (num % i === 0) {
//             return false;
//         }
//     }
//     return true;
// }
// console.log(primeNumber(3)); // Output: true



// const isPrime = n => {
//   for (let i = 2; i <= Math.sqrt(n); i++) {
//     if (n % i === 0) return false;
//   }
//   return n > 1;
// };

// console.log(isPrime(7)); // true







for (let i = 2; i <= 20; i++) {
  let p = true;
  for (let j = 2; j * j <= i; j++) {
    if (i % j === 0) { p = false; break; }
  }
  if (p) console.log(i);
}