//with closure
const CounterResult = (() => {
  let counter = 0; //local variable in closure
  return () => {
    counter += 1;
    return counter;
  };
})(); //IIFE or Immediately Invoked Function Expression or Self Invoking Function
console.log(CounterResult()); //1
console.log(CounterResult()); //2
console.log(CounterResult()); //3
