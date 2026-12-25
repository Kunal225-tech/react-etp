//ARROW FUNCTIONS - 
// function add(a,b){
//     return a + b;
// }

// const add = (a,b) => {
//     return a+b;
// }
// const add = (a,b) => a+b;
// console.log(add(10,8));

//LET,CONST,VAR - 
// var a = 10;
// let b = 20;
// const c = 30;

// a = 15 // allowed
// b = 25 // allowed
// c = 10 // not allowed

// if (true) {
//     let x = 10;
//     const y = 20;
//     var z = 30;
// }

//console.log(z); // 30
// console.log(x); // Error
// console.log(y); // Error

// ARRAY ITERATIONS - 
//const nums = [1,2,3,4,5];

// nums.forEach((n) => {
//     console.log(n);
// })

// const doubled = nums.map((n) => {
//     return n*2;
// })
// console.log(doubled);

// const even = nums.filter((n) => {
//     return n % 2 === 0;
// })
// console.log(even);

// const sum = nums.reduce((total,num) => {
//     return total + num
// },0)

// console.log(sum);


//DESTRUCTURING - 
// const colors = ["Red","Blue","Green"];
// const [first,second,third]  = colors;
// console.log(first);
// console.log(second);
// console.log(third);

// const student = {
//     name: "Kunal",
//     age: 20,
//     course: "CSE"
// };
// const { name, age, course } = student;
// console.log(name);
// console.log(age);
// console.log(course);
// const {name: renamed} = student;
// console.log(renamed);

//SPREAD AND REST OPERATORS - 

//1. spread - 
// const a = [1,2,3];
// const b = [...a,4,5];
// console.log(b);

// const student = {
//     name: "Kunal",
//     age: 20
// };
// const updatedStudent = {
//     ...student,
//     age: 21
// };
// console.log(updatedStudent);

//2.Rest - 
// function add(...numbers){
//     let sum = 0;
//     for(let i = 0;i<numbers.length;i++){
//         sum += numbers[i];
//     }
//     console.log(sum);
// }
// const nums = [1,2,3,4,5];
// add(...nums);

//Shallow and deep copy - 

//1.Shallow Copy - 

// const student = {
//     name: "Kunal",
//     address: {
//         city: "Phagwara"
//     }
// }

// const copy = {...student};
// copy.name = "Rahul";
// copy.address.city = "Chapra";
// console.log(student) // { name: 'Kunal', address: { city: 'Chapra' } }

//2. Deep Copy - 

// const student = {
//     name: "Kunal",
//     address: {
//         city: "Phagwara"
//     }
// }

// const copy = structuredClone(student);
// copy.name = "Rahul";
// copy.address.city = "Delhi";
// console.log(student);
// console.log(copy);

//Refrential equality - 

// const a = {name: "Kunal"}
// const b = {name: "Kunal"}

// console.log(a===b); // false;

// const a = {name: "Kunal"};
// const b = a;
// console.log(a === b); // true;