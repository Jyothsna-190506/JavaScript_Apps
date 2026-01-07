//functions in js
//rest parameters
const demo = (a, b, ...c) => {
  console.log(a);
  console.log(b);
  console.log(c);
};
demo(10, 20, 30, 40, 50);
//default parameters
const addNumbers = (a = 10, b) => {
  console.log(a + b);
};
addNumbers(30);
