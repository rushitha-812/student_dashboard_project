const DEMO_USER = {username:"admin", password:"admin123", name:"Administrator"};
const USERS_KEY = "studentPortalUsers";
function getUsers(){ try{return JSON.parse(localStorage.getItem(USERS_KEY))||[];}catch{return [];} }

const loginForm = document.getElementById("loginForm");
if(loginForm){
  loginForm.addEventListener("submit", (event)=>{
    event.preventDefault();
    const username=document.getElementById("username").value.trim();
    const password=document.getElementById("password").value;
    const registered=getUsers().find(user=>user.username.toLowerCase()===username.toLowerCase() && user.password===password);
    const validDemo=username===DEMO_USER.username && password===DEMO_USER.password;
    if(validDemo || registered){
      sessionStorage.setItem("studentPortalLoggedIn","true");
      sessionStorage.setItem("studentPortalName", validDemo ? DEMO_USER.name : registered.name);
      window.location.href="dashboard.html";
    }else{
      document.getElementById("loginMessage").textContent="Incorrect username or password. Please try again.";
    }
  });
}
const registerForm=document.getElementById("registerForm");
if(registerForm){
  registerForm.addEventListener("submit",(event)=>{
    event.preventDefault();
    const name=document.getElementById("fullName").value.trim();
    const username=document.getElementById("newUsername").value.trim();
    const password=document.getElementById("newPassword").value;
    const confirm=document.getElementById("confirmPassword").value;
    const message=document.getElementById("registerMessage");
    message.textContent="";
    if(password!==confirm){message.textContent="Passwords do not match.";return;}
    const users=getUsers();
    if(users.some(user=>user.username.toLowerCase()===username.toLowerCase())){message.textContent="That username is already registered.";return;}
    users.push({name,username,password});
    localStorage.setItem(USERS_KEY,JSON.stringify(users));
    message.style.color="#07865b";
    message.textContent="Account created. Redirecting to login...";
    setTimeout(()=>window.location.href="index.html",900);
  });
}
