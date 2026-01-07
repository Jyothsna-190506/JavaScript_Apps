const randnum = new Promise((resolve, reject) => {
  const randomgenerator = Math.floor(Math.random() * 10) + 1;
  if (randomgenerator > 4) {
    resolve("positive");
  } else {
    reject("negative");
  }
});
randnum
  .then((result) => {
    console.log(result);
  })
  .catch((result) => {
    console.log(result);
  });
console.log(Math.random());
