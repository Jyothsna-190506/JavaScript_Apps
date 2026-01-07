//for loop
for (var i = 0; i <= 10; i++) console.log(i);
//while loop
var i = 0;
while (i <= 10) {
  console.log(i);
  i++;
}
//dowhile loop
var i = 0;
do {
  console.log(i);
  i++;
} while (i <= 10);
//es6 loops
//forof loop
//forin loop    //this two loops are used to work with iterables(string,array,objects)
let pname = ["LG", "Apple", "Vivo", "Samsung", "Oppo"];
for (let names in pname) {
  console.log(pname[names]);
}
//for in
var cInfo = { id: 101, cname: "priya", c_add: "HYD" };
for (let info in cInfo) {
  console.log(cInfo[info]);
}
