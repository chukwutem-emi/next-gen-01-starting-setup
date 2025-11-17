// Code goes here!
const userName = "Max";

let age = 30;

age = 29;

function add(a:number, b:number) {
    let result;

    result = a + b;
    return result;
}

// if (age > 20) {
//     var isOld = true;
// }

// console.log(isOld)

const add2 = (a:number, b:number) => {
    return a + b;
};
console.log(add2(5, 2));

const printOutput:(a:number | string) => void = output => console.log(output);

const button = document.querySelector("button");

if (button) {
    button.addEventListener("click", event => console.log(event));
}


// spread operator

const hobbies = ["Sports", "Cooking"];

const  activeHobbies = ["hiking"]

activeHobbies.push(hobbies[0]);

// spread operator

activeHobbies.push(...hobbies)

const person = {
    firstName: "Max",
    userAge: 30
};

//  It create an exact copy of the data being extracted
const copiedPerson = {...person}

// Rest parameters (used fro excepting unlimited amount of argument)

const add3 = (...numbers:number[]) => {
    return numbers.reduce((currentResult, curValue) => {
        return currentResult + curValue;
    }, 0)
}
const addedNumbers = add3(5, 10, 2, 3.7);
console.log(addedNumbers);

//  Array and object destructuring

const [hobby1, hobby2, ...remainingHobbies] = hobbies;
console.log(hobbies, hobby1, hobby2);

const {firstName:userFirstName, userAge } = person;

console.log(userFirstName, userAge, person);