document.getElementById("myForm").addEventListener("submit",function(e){

e.preventDefault();

let name=document.getElementById("name").value.trim();
let email=document.getElementById("email").value.trim();
let password=document.getElementById("password").value.trim();
let confirmPassword=document.getElementById("confirmPassword").value.trim();

document.getElementById("nameError").innerHTML="";
document.getElementById("emailError").innerHTML="";
document.getElementById("passwordError").innerHTML="";
document.getElementById("confirmError").innerHTML="";
document.getElementById("successMessage").innerHTML="";

let valid=true;

if(name===""){
document.getElementById("nameError").innerHTML="Name is required";
valid=false;
}

let pattern=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

if(email===""){
document.getElementById("emailError").innerHTML="Email is required";
valid=false;
}
else if(!email.match(pattern)){
document.getElementById("emailError").innerHTML="Invalid Email";
valid=false;
}

if(password.length<8){
document.getElementById("passwordError").innerHTML="Minimum 8 characters";
valid=false;
}

if(password!==confirmPassword){
document.getElementById("confirmError").innerHTML="Passwords do not match";
valid=false;
}

if(valid){
document.getElementById("successMessage").innerHTML="Form Submitted Successfully";
document.getElementById("myForm").reset();
}

});