let generatedOTP = "";

function sendOTP(){
  const email = document.getElementById("email").value.trim();
  const msg = document.getElementById("msg");

  if(email=="" || !email.endsWith("@gmail.com")){
    msg.style.color="red";
    msg.innerText="Enter valid Gmail ID";
    return;
  }

  generatedOTP = Math.floor(100000 + Math.random() * 900000);
  msg.style.color="lightgreen";
  msg.innerText="OTP Sent : " + generatedOTP;
}

function login(){
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const otp = document.getElementById("otp").value.trim();
  const msg = document.getElementById("msg");

  if(email=="" || password=="" || otp==""){
    msg.style.color="red";
    msg.innerText="Please enter all details";
    return;
  }

  if(!email.endsWith("@gmail.com")){
    msg.style.color="red";
    msg.innerText="Invalid Gmail ID";
    return;
  }

  if(otp != generatedOTP){
    msg.style.color="red";
    msg.innerText="Invalid OTP";
    return;
  }

  msg.style.color="lightgreen";
  msg.innerText="Login Successful";

  setTimeout(()=>{
    window.location.href="profile.html";
  },2000);
}