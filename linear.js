// linear search algorithm implementation in JavaScript


function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i; // Return the index of the target
        }
    }
    return -1; // Return -1 if the target is not found
}
console.log(linearSearch([1, 2, 3, 4, 5], 3)); // Output: 2


// binary search algorithm implementation in JavaScript

// function binarySearch(arr, target) {
//     let left = 0;
//     let right = arr.length - 1;
//     while (left <= right) {
//         let mid = Math.floor((left + right) / 2);
//         if (arr[mid] === target) {
//             return mid; // Return the index of the target
//         } else if (arr[mid] < target) {
//             left = mid + 1;
//         } else {
//             right = mid - 1;
//         }
//     }
//     return -1; // Return -1 if the target is not found
// }
// console.log(binarySearch([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5)); // Output: 4