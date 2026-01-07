//validation logic
function validate() {
  //request data gathering logic
  let uname = document.getElementById("username").value;
  let pwd = document.getElementById("password").value;
  let regex = /[a-z][A-Z]/;

  //validation logic
  if (uname == "") {
    alert("Please enter username");
    return false;
  }
  if (pwd == "") {
    alert("Please enter password");
    return false;
  }
  if (pwd.length <= 8 || pwd.length >= 12) {
    alert("password should be minimum 8 characters or maximum 12 characters");
  }
  if (!regex.test(pwd)) {
    alert("Password should be combination of small and capital letters");
    return false;
  }
  return true;
}
