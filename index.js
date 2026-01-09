// Function to reverse a string
const reverseString = (str) => {
  return str.split("").reverse().join("");
};
const result = reverseString("hello");
// console.log(result);



// Function to count vowels in a string
const countVowels = (str) => {
  const vowels = "aeiou";
  let count = 0;
  for (let char of str.toLowerCase()) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
};
// console.log(countVowels("hello world"));



// Function to check if a string is a palindrome
const checkIfPalindrome = (str) => {
  const reversed = str.split("").reverse().join("");
  if (str === reversed) {
    return true;
  } else {
    return false;
  }
};
// console.log(checkIfPalindrome("racecar"));
// console.log(checkIfPalindrome("hello"));



// Function to find the maximum number in an array
const maximumNumber = (arr) => {
  return Math.max(...arr);
};
// console.log(maximumNumber([1, 5, 3, 9, 2]));



// Function to remove duplicates from an array
const removeDuplicates = (arr) => {
  return [...new Set(arr)];
};
// console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5]));



// Function to sum all numbers in an array
const sum = (arr) => {
  let total = 0;
  for (let i = 0; i < arr.length; i++) {
    total += Number(arr[i]);
  }
  return total;
};
// console.log(sum([1, 2, 3, 4, 5]));



// Function to filter even numbers from an array
const evenNumbers = (arr) => {
  let evenNumbers = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      evenNumbers.push(arr[i]);
    }
  }

  return evenNumbers;
};
// console.log(evenNumbers([1, 2, 3, 4, 5, 6]));



// Function to capitalize the first letter of each word in a string
const capitalize = (str) => {
  const words = str.split(" ");
  for (let i = 0; i < words.length; i++) {
    const singleWord = words[i];
    const letters = singleWord.split("");
    const firstLetter = letters[0].toUpperCase();
    letters[0] = firstLetter;
    words[i] = letters.join("");
  }
  return words.join(" ");
};
// console.log(capitalize("hello world from javascript"));



// Function to find the factorial of a number
const fraction = (num) => {
  let fraction = 1;
  for (let i = 1; i <= num; i++) {
    fraction *= i;
  }
  return fraction;
};
// console.log(fraction(0));



// Ping Pong challange
const pingPongChallange = () => {
  const pingPong = [];
  for (i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      pingPong.push("PingPong");
    } else if (i % 3 === 0) {
      pingPong.push("Ping");
    } else if (i % 5 === 0) {
      pingPong.push("Pong");
    } else {
      pingPong.push(i);
    }
  }

  return pingPong;
};
// console.log(pingPongChallange());
