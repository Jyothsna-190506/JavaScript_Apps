//promises chaining
const cleanroom = () => {
  return new Promise((resolve, reject) => {
    resolve("Room is cleaned");
  });
};
const removegarbage = (message) => {
  return new Promise((resolve, reject) => {
    resolve(message + "Garbage removed");
  });
};
const winicecream = (message) => {
  return new Promise((resolve, reject) => {
    resolve(message + "ice cream won");
  });
};
/*
cleanroom()
  .then((result) => {
    return removegarbage(result + "->");
  })
  .then((result) => {
    return winicecream(result + "->");
  })
  .then((result) => {
    console.log("Finished:" + result);
  })
  .catch((error) => {
    console.log("error:" + error);
  });
*/
//Execute all promises at a time
Promise.all([
  cleanroom(),
  removegarbage("start: "),
  winicecream("start: "),
]).then((messages) => {
  console.log("All tasks completed");
});
