function register(){

fetch("/api/auth/register",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

name:
document.getElementById("name").value,

email:
document.getElementById("email").value,

password:
document.getElementById("password").value

})

})

.then(res=>res.json())

.then(data=>{

alert(data.message);

window.location="login.html";

});
}

function login(){

fetch("/api/auth/login",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

email:
document.getElementById("email").value,

password:
document.getElementById("password").value

})

})

.then(res=>res.json())

.then(data=>{

alert(data.message);

localStorage.setItem(
"user",
JSON.stringify(data.user)
);

window.location="index.html";

});
}