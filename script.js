const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e){

e.preventDefault();

let valid = true;

const name = document.getElementById("name");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const message = document.getElementById("message");

document.querySelectorAll("small").forEach(item=>{
item.innerText="";
});

if(name.value.trim()==""){
name.nextElementSibling.innerText="Name is required";
valid=false;
}

const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailPattern.test(email.value)){
email.nextElementSibling.innerText="Enter valid email";
valid=false;
}

const phonePattern=/^[0-9]{10}$/;

if(!phonePattern.test(phone.value)){
phone.nextElementSibling.innerText="Enter 10 digit phone";
valid=false;
}

if(message.value.trim()==""){
message.nextElementSibling.innerText="Message required";
valid=false;
}

if(valid){

alert("Form Submitted Successfully!");

form.reset();

}

});

const addBtn=document.getElementById("addBtn");
const taskInput=document.getElementById("taskInput");
const taskList=document.getElementById("taskList");

addBtn.addEventListener("click",()=>{

if(taskInput.value.trim()=="") return;

const li=document.createElement("li");

li.innerHTML=`
${taskInput.value}
<button class="delete">Delete</button>
`;

taskList.appendChild(li);

taskInput.value="";

li.querySelector(".delete").onclick=()=>{
li.remove();
};

});