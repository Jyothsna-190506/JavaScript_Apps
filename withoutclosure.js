// without closure
let counter = 1; //global variable
const CounterResult = () => {
  let counter = 0; //local variable
  counter += 1;
  return counter;
};
console.log(CounterResult()); //1
console.log(CounterResult()); //1
console.log(CounterResult()); //1
