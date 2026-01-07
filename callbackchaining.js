const personinfo = () => {
  setTimeout(() => {
    console.log("info");
    let pid = [1001, 1002, 1003];
    console.log(pid);
    setTimeout(
      (rollno) => {
        const data = { name: "priya", qualification: "Btech" };
        console.log(
          `studentname ${data.name} qualification ${data.qualification} id is ${rollno}`
        );
      },
      2000,
      pid[1]
    );
  }, 2000);
};
personinfo();
