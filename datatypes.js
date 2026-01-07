//datatypes in script
var pemployee = true; //boolean
console.log(typeof pemployee);
var esi = null; //object
console.log(typeof esi);
var emdisg = ["developer", "Hr", "manager"]; //object
console.log(typeof emdisg);
var cusinfo = { cid: 1001, cusname: "priya", add: "guntur" }; //object
console.log(typeof cusinfo);
var pf; //undefined
console.log(typeof pf);
//advanced data types
var wiprotrunover = BigInt(123456789);
var name = Symbol("LG");
var name2 = Symbol("LG");
console.log(typeof name2); //symbol
console.log(typeof name); //symbol
console.log(name == name2); //false
console.log(typeof BigInt); //function
