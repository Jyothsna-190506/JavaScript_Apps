//apicalling
const getdetails = async () => {
  //request data gathering logic
  const userId = document.getElementById("userid").value;
  const para = document.getElementById("sample");
  const result = document.getElementById("simple");
  //validation logic
  if (userId === "") {
    alert("Please enter user id");
  }
  //business logic
  para.style.display = "block";
  result.innerHTML = "";
  //calling multiple APIs
  try {
    const [userres, postres] = await Promise.all([
      fetch(`https://jsonplaceholder.typicode.com/users/${userId}`),
      fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`), // it is called query string
    ]);
    const userData = await userres.json();
    const postData = await postres.json();
    //show result on browser
    result.innerHTML = `<h3>${userData.name}</h3> 
    <h2>${userData.email}</h2>
    <h3>Posts</h3> 
    <ul>${postData.map((post) => `<li>${post.title}</li>`)}</ul>`;
  } catch (error) {
    result.innerHTML = "Something went wrong";
  }
};
