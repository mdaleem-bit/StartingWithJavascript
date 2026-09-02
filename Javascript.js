// CONDITIONS
// var a = null;
// if(a > 0){
//     console.log("Positive");
// }else{
//     console.log("Zero");
// }

// if(a){
//     console.log("True");
// }else{
//     console.log("False");
// }



// CHROMEDEVTOOLS
// Node.js Terminal ke liye
//   console.log("Hey")

// Ye browser ke liye
// window.alert("Hey");



// EQUALVSEQUAL
// console.log(1 == 1);
// console.log(1 == '1');
// console.log(1 != '1');
// console.log(1 === '1');
// console.log(1 !== '1');



// LOOPS
// var i = 1;

// while(i <= 5){
//    console.log(i);
//    i++;
// }

// for(;i <= 5; i++){
//    console.log(i);
// }

// do{
//    hello();console.log(i);
//    i++; 
// }while(i <= 5);



// OPERATORS
// console.log(10+2);
// console.log(13/2);
// console.log(15.5%2);
 
// var a = 10;
// console.log(a +=2);
// console.log(a *=2);
// console.log(a++);
// console.log(++a);

// var b = 100;
// console.log(a == b);
// console.log(a < 30 && b > 10);
// console.log(a < 30 && b > 100);
// console.log(a < 30 || b > 100);



// TYPECOERCION
// console.log("Hello" + 'World');
// console.log("Hello"+"2");
// console.log("1"+1);
// console.log("1"-1);
// console.log("1"*5);
// console.log("1"/2);
// console.log("1">0);



// TYPES
// var a =10/0;
// console.log(a);
// var b = Math.pow(10,2);
// console.log(b);
// var c = Math.sqrt(25);
// console.log(c);
// var d = parseInt("100");
// console.log(d);
// var e;
// console.log(e);



// VARIABLE
// var a = 10;
// console.log(a);
// var b = 10.6
// console.log(b);

//PRACTICE
// hello();
// a = 10;
// function hello(){
//     console.log("abc");
// }
// console.log(a);
// var a = 10;

// hello();
// function hello(){
//     console.log("A");
// }


// const hello = function(){
//     console.log("A");
// }
// hello();

// Function Declaration
// add();
// function add(a, b) {
//     return a + b;
// }
// add(1,2);

// const numbers = [1, 2, 3, 4, 5];

// const result = numbers.map(num => num);
// console.log(result);

// const sum = numbers.reduce((total, num) => {
//     return total * num;
// }, 0);

// console.log(sum);

// let name = 10;
// function greet() {
//     // let name = 10;
//     console.log(name);
// }
// greet();

// var x = 10;

// function test() {
//    let name ="A";
//     // console.log(x);
// }
// console.log(x);
// test();

// const person = {
//   name: "Rahul",
//   age: 20,
//   city: "Delhi"
// };
// console.log(Object.entries(person));

// const hello = {
//     name: "Aleem",
//     age: 20,
//     city: "Islampur",
// }
// for(let key in hello){
//     console.log(key,hello[key]);
// }
// console.log(hello.name);
// console.log(hello["name"]);

// const key = "name";
// console.log(hello[key]);
// console.log(hello.key);

// setTimeout(() => {
//   console.log("Hello");
// }, 2000);

// console.log("Start");

// setTimeout(() => {
//   console.log("After 2 seconds");
// }, 2000);
// console.log("End");

console.log("Start");
setTimeout (() => {
    console.log("2 second");
}, 2000);
console.log("End");