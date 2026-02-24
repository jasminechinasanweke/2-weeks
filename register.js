let first_name = document.getElementById("inputFirstname")
let last_name = document.getElementById("inputLastname")
let email = document.getElementById("inputEmail")
let store_name = document.getElementById("Store")
let descp = document.getElementById("description")
let phone = document.getElementById("phone")
let password = document.getElementById("inputPassword")
let btnRegister = document.getElementById("btnRegister")
let emailRageX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
let PasswordRagex = /^(?=.*[a-z])(?=.*[A-z])(?=.*\d)(?=.*[@$!*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;
let is_validated;

btnRegister.addEventListener("click", async (e) => {
    e.preventDefault();
    let validate = { f_name: false, l_name: false, e: false, s: false, d: false, p: false, psw: false }
    if (inputFirstname.value == "" || inputFirstname.value == null) {
        inputFirstname.nextElementSibling.innerText = "first name is required";
        validate.f_name = false
    } else {
        inputFirstname.nextElementSibling.innerText = ""
        validate.f_name = true;
    }
    // last name
    if (inputLastname.value == "" || inputLastname.value == null) {
        inputLastname.nextElementSibling.innerText = "Last name is required";
        validate.l_name = false;
    } else {
        inputLastname.nextElementSibling.innerText = ""
        validate.l_name = true;
    }
    // email
    if (inputEmail.value == "" || inputEmail.value == null) {
        inputEmail.nextElementSibling.innerText = "Email  is required";
        validate.e = false;
    } else if (!emailRageX.test(inputEmail.value)) {
        inputEmail.nextElementSibling.innerText = "invalid email address"
        validate.e = false;
    } else {
        inputEmail.nextElementSibling.innerText = ""
        validate.e = true;
    }
    //  store
    if (store_name.value == "" || store_name.value == null) {
        store_name.nextElementSibling.innerText = "store name is required";
        validate.s = false
    } else {
        store_name.nextElementSibling.innerText = ""
        validate.s = true;
    }
    // description
    if (descp.value == "" || descp.value == null) {
        descp.nextElementSibling.innerText = "descrition  is required";
        validate.d = false
    } else {
        descp.nextElementSibling.innerText = ""
        validate.d = true;
    }
    // phone
     if (phone.value == "" || phone.value == null) {
        phone.nextElementSibling.innerText = "store name is required";
        validate.p = false
    } else {
        phone.nextElementSibling.innerText = ""
        validate.p = true;
    }
    //password
    if (inputPassword.value == "" || inputPassword.value == null) {
        inputPassword.nextElementSibling.innerText = "Password is required";
        validate.psw = false;
    } else if (!inputPassword.value.match(PasswordRagex)) {
        inputPassword.nextElementSibling.innerText = "password must contain at least 1 uppercase letter, 1 lowercase letter, one digit,one digit, one sepcial character and must be 8 characters long"
        validate.psw = false;
    } else {
        inputPassword.nextElementSibling.innerText = ""
        validate.psw = true;
    }
  
    if (is_validated) {
        // all_user_arr.push(user_obj);
        // localStorage.setItem("mydo_user", JSON.stringify(all_user_arr));
        // alert("registertion successful");
    }
    let user_obj = {
            first_name:first_name.value,
            last_name: last_name.value,
            email: email.value,
            phone:phone.value,
            store_name:store_name.value,
            descp:descp.value,
            password:password.value,
        };
     try {
    const resp = await fetch("http://ecommerce.reworkstaging.name.ng/v2/merchants", {
      method: "POST",
      body: JSON.stringify(user_obj),
    });
    const data = await resp.json();
    alert("merchant Registered successfully");
    window.location.href = "./Login.html";
  } catch (err) {
    alert("An error occurred");
    console.log(err);
  }
});
