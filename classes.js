//Creating objects
const employee = {

    calTax(){
        console.log("Tax rate is 10%");
    },
};

const info = {

    salary: 100000,
    name: "madhav"
};

info.__proto__ = employee;

//Classes
class ToyotaCar {

    constructor(){

        console.log("Creating a new obj");
    }
    start(){
        console.log("start");
    }
    end(){
        console.log("end");
    }
    setBrand(brand){
        this.brand = brand;
    }
};

let newCar = new ToyotaCar();
newCar.start();
newCar.setBrand("lexus");
console.log(newCar.brand);

//Inheritance

class Parent {

    hello(){
        console.log("Hello");
    }
};

class child extends Parent{};

let obj = new child();
obj.hello();

class Person {

    constructor(name){

        this.name = name;
    }
    eat(){  
        console.log("eat");
    }
    sleep(){
        console.log("6 hrs sleeping.");
    }
};
class Engineer extends Person{

    constructor(branch){

        super();   // It is neccessary when we use 'this' method
        this.branch = branch;
    }
    work(){

        console.log("16hrs working - bc majdoor bana rakha hai");
    }
};

let eng1 = new Engineer("software");
console.log(eng1.branch);
console.log(eng1.name);