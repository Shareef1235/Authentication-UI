
const form = document.getElementById("authForm");
const toggleBtn = document.getElementById("toggleBtn");
const title = document.getElementById("formTitle");
const message = document.getElementById("message");

let isLogin = true;

/* SWITCH LOGIN / SIGNUP */

toggleBtn.onclick = () => {

isLogin = !isLogin;

title.innerText = isLogin ? "Login" : "Sign Up";

document.getElementById("toggleText").innerHTML =
isLogin
? `Don't have account? <span id="toggleBtn">Sign up</span>`
: `Already have account? <span id="toggleBtn">Login</span>`;

document.getElementById("toggleBtn").onclick = toggleBtn.onclick;

};

/* AUTH SYSTEM */

form.onsubmit = (e) => {

e.preventDefault();

let email = document.getElementById("email").value;
let password = document.getElementById("password").value;

let users = JSON.parse(localStorage.getItem("users")) || [];

if(isLogin){

let user = users.find(u=>u.email===email && u.password===password);

if(user){

message.style.color="green";
message.innerText="Login Successful ✅";

}else{

message.style.color="red";
message.innerText="Invalid credentials ❌";

}

}else{

let exists = users.find(u=>u.email===email);

if(exists){

message.style.color="red";
message.innerText="User already exists";

return;

}

users.push({email,password});

localStorage.setItem("users",JSON.stringify(users));

message.style.color="green";
message.innerText="Account created successfully 🎉";

}

};