/*===== LOGIN SHOW and HIDDEN =====*/
const signUp = document.getElementById('sign-up'),
    signIn = document.getElementById('sign-in'),
    loginIn = document.getElementById('login-in'),
    loginUp = document.getElementById('login-up')


signUp.addEventListener('click', ()=>{
    // Remove classes first if they exist
    loginIn.classList.remove('block')
    loginUp.classList.remove('none')

    // Add classes
    loginIn.classList.toggle('none')
    loginUp.classList.toggle('block')
})

signIn.addEventListener('click', ()=>{
    // Remove classes first if they exist
    loginIn.classList.remove('none')
    loginUp.classList.remove('block')

    // Add classes
    loginIn.classList.toggle('block')
    loginUp.classList.toggle('none')
})
function validateForm() {
    // Egyptian phone number regex (matches 010, 011, 012, 015 followed by 8 digits)
    const phoneRegex = /^(010|011|012|015)\d{8}$/;
   

    // ITI email regex (ensures email ends with @iti.com)
    const emailRegex = /^[a-zA-Z0-9._%+-]+@iti\.com$/;

    const phoneInput = document.getElementById("phone").value;
    const emailInput = document.getElementById("email").value;
    const userName=document.getElementById("username").value;
    const pass=document.getElementById("pass").value;

    let resultMessage = "";

    // Validate phone number
    if (!phoneRegex.test(phoneInput)) {
        resultMessage += "Invalid phone number format.<br>";
    } else {
        resultMessage += "Phone number is valid.<br>";
    }

    // Validate email address
    if (!emailRegex.test(emailInput)) {
        resultMessage += "Invalid email address format.<br>";
    } else {
        resultMessage += "Email address is valid.<br>";
    }

    document.getElementById("result").innerHTML = resultMessage;
 
  

    document.getElementById("loginButton").onclick = function () {
       
        if (phoneInput && emailInput && pass && userName) {
            if (phoneRegex.test(phoneInput) && emailRegex.test(emailInput)) {
                window.location = "#login-in";
            }
        } 
    };
}

document.getElementById("goToSite").onclick = function (event) {
    event.preventDefault(); // Prevent form submission

    const logPass = document.getElementById("logPass").value;
    const logUser = document.getElementById("logUser").value;

    console.log("logPass:", logPass); 
    console.log("logUser:", logUser); 

    if (logUser && logPass) {
        console.log("Both logUser and logPass are filled."); 
        window.location.href = "../html/Home.html";
    } else {
        console.log("Either logUser or logPass is empty.");
        document.getElementById("error").innerHTML = "Please fill up both inputs";
    }
};