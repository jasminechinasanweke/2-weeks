
let email = document.getElementById("inputEmail")
let password = document.getElementById("inputPassword")
let btnRegister = document.getElementById("btnRegister")
let emailRageX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
let PasswordRagex = /^(?=.*[a-z])(?=.*[A-z])(?=.*\d)(?=.*[@$!*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;
let is_validated;
let CORS_PROXY = 'https://corsproxy.io/?'

btnRegister.addEventListener("click", async(e) => {
    e.preventDefault();
    let validate = { e: false, psw: false }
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
       
    }
     let user_obj = {
            email: email.value,
            password: password.value,
        };
    try {
        const resp = await fetch(CORS_PROXY + encodeURIComponent("http://ecommerce.reworkstaging.name.ng/v2/merchants/login"), {
            method: "POST",
            body: JSON.stringify(user_obj),
        });
        const data = await resp.json();
        alert("merchant Loging successfully");
        // window.location.href = "./Login.html";
    } catch (err) {
        alert("An error occurred");
        console.log(err);
    }

});