//function Palindrome(str) {
   // const cleanedStr = str.replace(/[^A-Za-z0-9]/g, '').toLowerCase();
   // const reversedStr = cleanedStr.split('').reverse().join('');
   // return cleanedStr === reversedStr;
//}
//console.log(Palindrome("racecar")); // Output: true
//console.log(Palindrome("hello")); // Output: false



function Palindrome(num) {
    const strNum = num.toString();
    const reversedStrNum = strNum.split('').reverse().join('');
    return strNum === reversedStrNum;
}
console.log(Palindrome(123)); // Output: true
console.log(Palindrome(131)); // Output: false