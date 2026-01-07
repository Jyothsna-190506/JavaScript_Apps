//Bind method
const empInfo = {
  empId: 2001,
  empname: "Jyothsna priya",
  empDetails: function (department, designation) {
    return (
      this.empId + " " + this.empname + " " + department + " " + designation
    );
  },
};
const emp1 = {
  empId: 3001,
  empname: "priya sunkara",
};
const bindEmp = empInfo.empDetails.bind(emp1, "IT", "Developer");
console.log(bindEmp());
