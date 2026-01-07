//this keyword importance
const empinfo = {
  fname: "Priya",
  lname: "Sunkara",
  fullname: function () {
    return this.fname + " " + this.lname;
  },
};
console.log(empinfo.fullname());
