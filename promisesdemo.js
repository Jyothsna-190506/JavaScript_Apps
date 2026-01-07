//promises syntax
const movierating = new Promise((resolve, reject) => {
  let rating = 3;
  if (rating > 4) {
    resolve("Good movie");
  } else {
    reject("Waste of ur time");
  }
});
movierating
  .then((result) => {
    console.log(result);
  })
  .catch((result) => {
    console.log(result);
  });
