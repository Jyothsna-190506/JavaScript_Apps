const express=require("express");
const app=express();
function hello(req,res) {
    res.send("Hello,Jyothsna Priya");
}
function helloName(req,res) {
    var name=req.params.name;
    res.send("Hello " + name);
}
function add(req,res) {
    var num1=req.params.num1;
    var num2=req.params.num2;
    res.send(parseInt(num1)+parseInt(num2));
}
app.get("/",hello);
app.get("/greet/:name", helloName);
app.get("/add/:num1/:num2",add);
app.listen(3000);