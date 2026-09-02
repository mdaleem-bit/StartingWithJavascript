// OBJECTS
var student = {
    name: "Aleem",
    age: 19,
    marks: 90,
}
// DOT NOTATION
console.log(student.name);
// SQUARE DOT NOTATION
console.log(student["age"]);
// VARIABLE KE THROUGH ACCES KRNA H TO
const key = "name";
console.log(student[key]);   // Rahul
console.log(student.key);    // undefined
// DELETE KRNE KA
delete student.name;
console.log(student);


// OBJECT STORED
var obj = {
    p1: 10,
};
 var obj2 = obj;

console.log(obj); //{ p1: 10 }
// AGAR P1 KI VALUE PRINT KRNA H TO
console.log(obj2.p1);
// EQUAL CHECK KRNA H
console.log(obj == obj2);   // true
console.log(obj === obj2);  // true


// ITERATING OVER OBJECT
const person = {
  name: "Rahul",
  age: 20,
  city: "Delhi"
};
for (let key in person) {
  console.log(key, person[key]);
}

// OBJECT KEYS
console.log(Object.keys(person)); // ["name", "age", "city"]
// OBJECT VALUES
console.log(Object.values(person)); // ["Rahul", 20, "Delhi"]
// OBJECT ENTRIES
console.log(Object.entries(person));
// OBJECT ASSIGN
const a1 = { a: 1 };
const a2 = { b: 2 };
const result = Object.assign({}, a1, a2);
console.log(result);
//HAS OWN PROPERTY (Check karta hai ki object ke paas particular property hai ya nah)
console.log(person.hasOwnProperty("name")); // true
console.log(person.hasOwnProperty("salary")); // false


// NESTED OBJECT
var student = {
    name: "Aleem",
    regNo: 16,
    mark: 90,
    "2": "two",
    address:{
        state: "bihar",
        pincode: 12345
    }
};
console.log(student.mark);
console.log(student.address.state);


// ARRAYS AND OBJECTS
var arr = [10,20,30,40,50];
console.log(arr);
console.log(arr[0]); 
console.log(arr[1]);

var arr2 = {
    "0": 10,
    "1": 20,
    "2": 30,
    "3": 40,
    "4": 50,
}
console.log(arr2);


// ITERATING OVER ARRAY USING FOR IN
var arr3 = [10,20,30,40,50];
for(var i in arr3){
    console.log(i);
}


// TIMING EVENTS
// SET TIME OUT
setTimeout(() => {
  console.log("Hello");
}, 2000);


console.log("Start");
setTimeout(() => {
  console.log("After 2 seconds");
}, 2000);
console.log("End");

// SET INTERVAL
setInterval(() => {
  console.log("Hello");
}, 2000);

// CLEAR INTERVAL
let count = 0;
const timer = setInterval(() => {
  count++;
  console.log(count);
  if (count === 5) {
    clearInterval(timer);
  }
}, 1000);

var student = {
    
}
