// const { Person } = require("./person");

// const person = new Person("felipe");

//require("./modules/fs");

//require('./modules/http')
 

import { config } from "dotenv";

import { connectToDatabase } from "./src/database/connect.js";

config();

connectToDatabase();

await import("./modules/express.js");
// console.log(person.sayName());
