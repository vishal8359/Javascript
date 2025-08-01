//Practice set - 1
const prompt = require("prompt-sync")()
// Question(1) : Create a variable of type string and try to add a number to it. 
let a = "Vishal";
let num = prompt("Enter the num : ");
console.log(a+num);

//Question(2) : Find the data type of num.
let category = typeof(num);
console.log(category);

//Question(3) : Create a const object in javascript. Can you change it to hold a number later?
const employee = {

    Name : "vishal",
    age : 19,
    DOB : "30/11/2004"
} 
console.log(employee);
// employee = 15;     --> This will throw typeError as once a const variable is defined then it can't be changed.

//Question(4) : Try to add a new key in a const object that we define earlier.

// employee = {

//     Name : "vishal",
//     age : 19,
//     DOB : "30/11/2004",
//     salary : 10
// }                        ------> This will also not work.

//Question(5) : Write a JS program to create a word meaning dictonary of 5 words.
let Dictonary = {

    enthusiasm : "strong excitement of feeling",
    perpetual : " continuing forever : EVERLASTING",
    contemporary : "happening, existing, living, or coming into being during the same period of time",
    ordinary : "of a kind to be expected in the normal order of events",
    elegance : "dignified gracefulness or restrained beauty of style "
}

console.log(Dictonary.contemporary);