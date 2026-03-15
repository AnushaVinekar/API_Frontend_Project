const apiURL = "http://localhost:3000/api/users";

function loadUsers(){

fetch(apiURL)
.then(res => res.json())
.then(data => {

const list = document.getElementById("userList");
list.innerHTML="";

data.forEach((user,index)=>{

const li = document.createElement("li");

li.innerHTML =
user.name +
` <button onclick="deleteUser(${index})">Delete</button>`;

list.appendChild(li);

});

});
}

function addUser(){

const name = document.getElementById("name").value;

fetch(apiURL,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body: JSON.stringify({name:name})
})
.then(()=>{

loadUsers();

});

}

function deleteUser(id){

fetch(apiURL + "/" + id,{
method:"DELETE"
})
.then(()=>{

loadUsers();

});

}

loadUsers();