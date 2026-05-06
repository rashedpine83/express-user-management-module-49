const express = require("express");
const app = express();
const cors = require("cors");
const port = process.env.PORT || 8000;

//middleware
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello from user express");
});

const users = [
  { id: 1, name: "Kamal", email: "kamal@example.com" },
  { id: 2, name: "Jamal", email: "jamal@example.com" },
  { id: 3, name: "Rohim", email: "rohim@example.com" },
];

app.get("/users", (req, res) => {
  res.send(users);
});

app.post("/users", (req, res) => {
  console.log("Data in the request", req.body);
  const newUser = req.body;
  newUser.id = users.length + 1;
  users.push(newUser);
  res.send({ success: true, data: newUser, massage: "post method is working" });
});

app.get("/products", (req, res) => {
  res.send("Products are jumping");
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
