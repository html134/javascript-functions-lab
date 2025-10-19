function greet(name) {
    return "Hello " + name + "!";
}
console.log(greet("Collins"));
function addNumbers(num1, num2) {
    return num1 + num2;
}
console.log("Sum:", addNumbers(5, 7));
let x = 10;
function changeValue() {
    let x = 20;
    console.log("Inside function, x =", x);
}
console.log("Before function call, x =", x); 
changeValue();
console.log("After function call, x =", x);
function outerFunction() {
    let count = 0;
    return function() {
        count++;
        console.log("Current count:", count);
    };
}
const counter = outerFunction();
counter(); 
counter(); 
counter();