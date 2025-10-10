
/// Question : ১️⃣ একটা ৫টা রঙের নামের অ্যারে বানাও এবং এর length প্রিন্ট করো।

let color = ['red','blue','pink','gray','green'];
const colorLength = color.length;
console.log(colorLength);


//২️⃣ ["Apple", "Banana", "Mango"] কে এক লাইনে string এ পরিণত করো।

let fruits = ["Apple", "Banana", "Mango"];
const str = fruits.toString();
const toJoin = fruits.join(" , ")
console.log(str, toJoin);

// ["A", "B", "C", "D"] অ্যারে থেকে ৩য় আইটেমটি প্রিন্ট করো।
const alphabet = ["A", "B", "C", "D"] ;
console.log(alphabet[2])

///  ["Learning", "JavaScript", "is", "fun"] কে একসাথে করে একটা বাক্য বানাও।

const sentence = ["Learning", "JavaScript", "is", "fun"];
const newSentence = sentence.join("  ");
console.log(newSentence)

///৫️⃣ ["pen", "pencil", "eraser", "sharpener"] থেকে শেষের আইটেমটা সরাও।

const items = ["pen" , "pencil" , "eraser" , "sharpner"];
items.pop()
console.log(items);

//// ৬️⃣ উপরের অ্যারেটাতে "marker" যোগ করো শেষে।
 const itemsArray = ["pen" , "pencil" , "eraser" , "sharpner"];
 itemsArray.push("marker");
 console.log(itemsArray)


////["Dhaka", "Chittagong", "Khulna"] অ্যারে থেকে প্রথম আইটেম সরাও।

let places = ["Dhaka", "Chittagong", "Khulna"];
places.shift();
console.log(places);

/// ঐ একই অ্যারেতে শুরুতে "Rajshahi" যোগ করো।
let addPlaces = ["Dhaka", "Chittagong", "Khulna"];
addPlaces.unshift("Rajsahi");
console.log(addPlaces)


////  Level 2 ....................

// [10, 20, 30, 40, 50, 60] থেকে নতুন একটা অ্যারে বানাও যেখানে শুধু [20, 30, 40] থাকবে।

let numbers = [10, 20, 30, 40, 50, 60];
const sliceNum = numbers.slice(1,4);
console.log(sliceNum);


///৯️⃣ ["A", "B", "C"] এবং ["D", "E"] একসাথে জোড়া লাগাও।

const alphabet1 = ["A", "B", "C"];
const alphabet2 = ["D" , "E"];
const res = alphabet1.concat(alphabet2);
console.log(res);


//// নিচের কোডে দ্বিতীয় আইটেম ডিলিট করো, কিন্তু splice() ব্যবহার কোরো না।

let nums = [10,20,30,40,65];
delete nums[1];
console.log(nums);

/// level-3 ...........

//২️⃣ নিচের কোডে প্রথম দুইটা আইটেম কপি করে শেষের দিকে বসাও।

const copyArry = [1, 2, 3,4,5];
const newArr=  copyArry.copyWithin(3, 0, 2);  
console.log(newArr); 

//[1, [2, 3], [4, [5]]] এই nested অ্যারেটাকে এক লেভেলে নিয়ে আসো।

const nestedArray = [1, [2, 3], [4, [5]]];
const newArray = nestedArray.flat(2);
console.log(newArray);

// নিচের অ্যারে থেকে মাঝের ২টা আইটেম replace করো 99 এবং 100 দিয়ে।

let arr = [12,45,22,43,11,33];
arr.splice(1,2 , 99 ,100);
console.log(arr);


//  //নিচের কোডের আউটপুট কী হবে বলে মনে করো?

let a = [1, 2, 3, 4, 5];
let b = a.slice(1, 4);
let c = a.splice(1, 4);
console.log(a, b, c);


//নিচের অ্যারেতে "banana" রিমুভ করো, কিন্তু আসল অ্যারেটা যেন না পরিবর্তন হয়।

let fruitsArr = ["apple", "banana", "cherry"];
let newfruitsArr=  fruitsArr.toSpliced(1, 1 );
console.log(fruitsArr);
console.log(newfruitsArr);

///৮️⃣ নিচের nested অ্যারে থেকে শুধু "c" প্রিন্ট করো।
const nesArray = ["a" ,["b","c"] ,"d"];
const newNesArray = nesArray[1][1];
console.log(newNesArray)

/// নিচের অ্যারেটাকে উল্টো করে দাও, কিন্তু .reverse() ব্যবহার কোরো না।
 
let sentenceArray = ["Js" ,"love","I"];
let reversed = [];
for(i = sentenceArray.length; i>0; i--){
   reversed.push(sentenceArray.pop());
}

for(i = 0 ; i < sentence.length ; i++){
   const sentece  = sentenceArray[i];
   reversed.unshift(sentece)
}

console.log(reversed);
