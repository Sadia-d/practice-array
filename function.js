 /// QUESTION-1: একটা ফাংশন বানাও যেটা “Hello World” প্রিন্ট করবে।

 function printHello(){
    console.log('Hello world');
 }
 printHello();

  /// QUESTION-2: একটা ফাংশন বানাও যেটা নাম ইনপুট হিসেবে নিয়ে “Hello <name>” রিটার্ন করবে।

  function greet(name){
    return 'Hello'+' '+ name;
  }
  const result = greet('sadia');
  console.log(result);

  /// QUESTION-3:একটা ফাংশন বানাও যেটা দুইটা সংখ্যা যোগ করবে।
    
function addNumbers(x , y){
    return x + y;
}

let res = addNumbers(12,21);
console.log('sum of the number',res);

/// QUESTION-4: এমন একটা ফাংশন বানাও যেটা সংখ্যা জোড় না বিজোড় সেটা বলে দেবে।

function evenOrOdd(num){
    if(num % 2 === 0){
        console.log("even number" , num);
    }
    else{
        console.log("odd number" , num);
    }
}

evenOrOdd(12);
evenOrOdd(5);

/// QUESTION-5: একটা ফাংশন বানাও যেটা ১ থেকে n পর্যন্ত সংখ্যা প্রিন্ট করবে।

function printNumber(n){ 
    for(let i = 1; i <= n; i++){
       console.log(i);
    }
   
}
printNumber(5);

 /// QUESTION-6: একটা ফাংশন বানাও যেটা অ্যারেতে কয়টা আইটেম আছে সেটা রিটার্ন করবে।


function arrayItems(numbers){
  return numbers.length;
}

let array = arrayItems([12,1,2,4,3,6,7]);
console.log('array length',array);

 /// QUESTION-7: একটা ফাংশন বানাও যেটা একটা নাম নেবে আর প্রথম অক্ষরটা বড় হাতের করবে।

 function myName(name){
    let capitalize = name[0].toUpperCase() + name.slice(1);
    console.log(capitalize);
 }
myName('subaita');


/// QUESTION-8:একটা ফাংশন বানাও যেটা একটা সংখ্যা নেবে আর তার Square রিটার্ন করবে।

function squareNumber(a){
    return a*a;
}

const return_square = squareNumber(4);
console.log(return_square);


/// QUESTION-9:একটা ফাংশন বানাও যেটা একটা স্ট্রিং রিভার্স করে দিবে।

  function reverseString(str){
      return str.split('').reverse().join('');
  }

let reversed = reverseString('Hello');
console.log(reversed)

/// QUESTION-10: একটা ফাংশন বানাও যেটা অ্যারের সব সংখ্যার যোগফল বের করবে।

 function sumOfArray(arr){
    let sum = 0;
    for(let i = 0; i<arr.length ; i++){
        sum+= arr[i];      
    }
        console.log(sum);
 }
  sumOfArray([1,2,9]);

  /// QUESTION-11: একটা ফাংশন বানাও যেটা বলে দেবে কোনো সংখ্যা ৩ ও ৫ উভয় দিয়ে বিভাজ্য কিনা।

   function myFunction(n){
            if(n % 3 === 0 && n % 5 === 0){
                console.log('divide by the numbers');
            }
            else{
                console.log(' not divide by the numbers');
            }
   }
 myFunction(15);


  
 //// একটা ফাংশন বানাও যেটা ১ থেকে n পর্যন্ত সংখ্যার যোগফল বের করবে।

function sumNumber(n){
    let sum = 0;
    for(let i = 1; i <= n; i++){
        sum+= i;
    }
   return sum
}
let sumNums = sumNumber(5);
console.log(sumNums)

function add1ToN(n){
    return n*(n+1)/2;
}
let addNums= add1ToN(6);
console.log(addNums);

// একটা ফাংশন বানাও যেটা অ্যারের মধ্যে সবচেয়ে বড় সংখ্যা বের করবে।
  function maxOfArray(n){
    return Math.max(...n)
  }
  let maxNumber = maxOfArray([12,32,11,23,76,8,9])
 console.log(maxNumber)
//একটা ফাংশন বানাও যেটা চেক করবে কোনো শব্দে "a" আছে কিনা।

function checkAlphabet(alphabet){
  return alphabet.includes('a');
}

let alphabets = checkAlphabet('apple');
console.log(alphabets)