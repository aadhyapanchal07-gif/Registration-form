const form = document.getElementById("registerForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const fullname = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const course = document.getElementById("course").value;

    if(fullname === ""){
        alert("Please enter your full name.");
        return;
    }

    if(email === ""){
        alert("Please enter your email.");
        return;
    }

    if(password.length < 6){
        alert("Password must be at least 6 characters.");
        return;
    }

    if(course === ""){
        alert("Please select a course.");
        return;
    }

    message.style.color = "green";
    message.innerHTML = "Registration Successful!";

    form.reset();

});