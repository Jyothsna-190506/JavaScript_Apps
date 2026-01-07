//call method
const studentInfo = {
  studentDetails: function (age, qualification) {
    return this.fname + " " + this.lname + " " + age + " " + qualification;
  },
};
const student1 = {
  fname: "priya",
  lname: "sunkara",
};
console.log(studentInfo.studentDetails.call(student1, 22, "B.Tech"));
