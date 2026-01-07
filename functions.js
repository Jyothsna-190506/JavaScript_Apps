//functions
function showMessage() {
  console.log("HI");
}
showMessage();
//function with parameters
function sumOfNumbers(a, b) {
  console.log("sum is :" + (a + b));
}
sumOfNumbers(20, 30);
//function with return value
function mulResult(a, b) {
  return a * b;
}
const result = mulResult(10, 20);
console.log("mul is:" + result);
//es6 new functions
//Arrow function without parameters
const first = () => {
  console.log("arrow function demo");
};
first();
//arrow function with parameters
const addNumbers = (a, b) => {
  //arrow function in a simple way(if it contains 1 statement)
  console.log(a + b);
};
addNumbers(20, 30);
const addNum1 = (a, b) => a + b;
console.log("sum is:", addNum1(10, 20));
//arrow function with return value
const mulNum = (a, b) => {
  return a * b;
};
const res = mulNum(20, 5);
console.log("result is:" + res);
//in a simple way
const mulNum1 = (a, b) => a * b;
const res1 = mulNum1(10, 30);
console.log("result:" + res1);
