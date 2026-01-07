//Es6+ features
//how to define multi line strings
//with backtick
let desc = `Vignan Lara Institute of Technology & Science is a reputed engineering college.
It focuses on quality education and practical learning.
The institute encourages innovation, discipline, and ethical values.
It helps students build strong careers and a bright future.`;
console.log(desc);
//string interpolation
let firstName = "Jyothsna priya";
let lastName = "Sunkara";
console.log(`${firstName} ${lastName}`);
//array destructing
const pnames = ["realme", "LG", "vivo"];
let [brand1, brand2, brand3] = pnames;
console.log(brand1);
console.log(brand2);
console.log(brand3);
//object destructing
const movieinfo = {
  moviename: "bahubali",
  director: "rajmouli",
  producer: "shobu",
};
let { moviename, director, producer } = movieinfo;
console.log(moviename);
console.log(director);
console.log(producer);
