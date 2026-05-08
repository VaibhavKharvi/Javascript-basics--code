// function duplicate(arr) {
//     const seen = new Set();
//     const duplicates = new Set();

//     for (const item of arr) {
//         if (seen.has(item)) {
//             duplicates.add(item);
//         } else {
//             seen.add(item);
//         }
//     }

//     return Array.from(duplicates);
// }
// console.log(duplicate([1, 2, 3, 4, 2, 5, 1])); // Output: [1, 2]



// let arr = [1, 2, 3, 4, 2, 5, 1];
// let seen = new Set();
// let duplicates = new Set();

// for (let item of arr) {
//     if (seen.has(item)) {
//         duplicates.add(item);
//     } else {
//         seen.add(item);
//     }
// }

// console.log(Array.from(duplicates)); // Output: [1, 2]


const duplicates = arr => [...new Set(arr.filter((v,i,a)=>a.indexOf(v)!==i))];

console.log(duplicates([1,2,3,4,2,5,1])); // [2,1]