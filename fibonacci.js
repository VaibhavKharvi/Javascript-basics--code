// function fibonacci(n) {
//     if (n <= 0) {
//         return [];
//     }
//     const sequence = [0];
//     if (n > 1) {
//         sequence.push(1);
//         for (let i = 2; i < n; i++) {
//             sequence.push(sequence[i - 1] + sequence[i - 2]);
//         }
//     }
//     return sequence;
// }
// console.log(fibonacci(10)); // Output: [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]


let a = 0, b = 20;
for (let i = 0; i < 10; i++) {
  console.log(a);
  [a, b] = [b, a + b];
}