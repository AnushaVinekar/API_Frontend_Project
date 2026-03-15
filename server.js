const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

let users = [];

app.get("/api/users", (req, res) => {
res.json(users);
});

app.post("/api/users", (req, res) => {
const user = req.body;
users.push(user);
res.json({message:"User added"});
});

app.put("/api/users/:id", (req, res) => {
const id = req.params.id;
users[id] = req.body;
res.json({message:"User updated"});
});

app.delete("/api/users/:id", (req, res) => {
const id = req.params.id;
users.splice(id,1);
res.json({message:"User deleted"});
});

app.listen(3000, () => {
console.log("Server running on port 3000");
});