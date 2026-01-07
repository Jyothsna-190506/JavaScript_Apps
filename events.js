//event logic
let btnval = document.getElementById("demo");
function first() {
  alert("HI");
}
function second() {
  alert("Hello");
}
//btnval.onclick = first();
//btnval.onclick = second();
//about addeventlistener()
btnval.addEventListener("Click", first);
btnval.addEventListener("Click", second);
let h2val = document.getElementById("demo1");
const overlogic = () => {
  h2val.style.color = "blue";
};
const outlogic = () => {
  h2val.style.color = "red";
};
h2val.addEventListener("mouseover", overlogic);
h2val.addEventListener("mouseout", outlogic);
let uname = document.getElementById("firstname");
let uvalue = document.getElementById("sam");
const unamevalue = () => {
  let name = uname.value;
  uvalue.textContent = name;
};
uname.addEventListener("input", unamevalue);
