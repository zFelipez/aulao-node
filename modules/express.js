import express from "express";
import { UserModel } from "../src/models/user.model.js";

//inicializar o express
const app = express();

//sinaliza o express que vai receber json
app.use(express.json());

//metodo get
app.get("/home", (req, res) => {
  res.contentType("application/html");
  res.status(200).send("<h1> Hello world with express </h1>");
});

app.get("/users", async (req, res) => {
  try {
    const users = await UserModel.find({});

    res.status(200).json(users);
  } catch (error) {
    return res.status(500).send(error.message);
  }
});

app.get("/users/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const user = await UserModel.findById(id);

    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).send(error.message);
  }
});

app.patch("/users/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const updatedUser = await UserModel.findByIdAndUpdate(id, req.body, {new:true });

    return res.status(200).json(updatedUser);
  } catch (error) {
    return res.status(500).send(error.message);
  }
});


app.post("/users", async (req, res) => {
  try {
    const user = await UserModel.create(req.body);

    res.status(201).json(user);
  } catch (error) {
    return res.status(500).send(error.message);
  }
});

app.delete("/users/:id", async (req, res) => {
  try {
 
    const id = req.params.id; 
    const user = await UserModel.findByIdAndDelete(id);

    res.status(200).json(user);
  } catch (error) {
    return res.status(500).send(error.message);
  }
});

//porta que sera utilizada no servidor
const port = 8080;

//inicializar o servidor
app.listen(port, () => {
  console.log("rodando com express na porta:", port);
});
