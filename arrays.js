//arrays in js
let pname = ["vivo", "lg", "realme", "samsung"]; //literal syntax
let price = new Array(20000, 50000, 30000, 40000); //object syntax
console.log(pname[2]);
for (let names of pname) {
  console.log(names);
}
//for each method
let names = pname.forEach((values) => {
  console.log(values);
});
//to add
//1.push() 2.unshift() 3.splice()
pname.push("oneplus");
console.log(pname);
pname.unshift("oppo");
console.log(pname);
pname.splice(2, 0, "nokia", "apple");
console.log(pname);
//replace
pname[2] = "poco";
console.log(pname);
//delete
//1.pop() 2.shift() 3.delete operator
pname.pop();
console.log(pname);
pname.shift();
console.log(pname);
//delete pname[2];
console.log(pname);
//length
console.log(pname.length);
//to get portion of array values
console.log(pname.slice(2, 4));
console.log(pname.slice(-4, -2));

//sort
console.log(pname.sort());
//reverse
console.log(pname.reverse());
console.log(price.sort());
console.log(price.reverse());
//Arrays new methods(ES6+)
//reduce
let sum = price.reduce((total, value) => {
  return total + value;
});
console.log(sum);
//map
const offerPrice = price.map((value) => {
  return value - 5000;
});
console.log(offerPrice);
//to concate arrays
const pnames1 = ["iphone", "nokia"];
console.log(pname.concat(pnames1));
//spread operator
let productnames = [...pname, ...pnames1];
console.log(productnames);
//we need to explore remaining methods
