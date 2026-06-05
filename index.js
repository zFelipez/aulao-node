const { Person } = require("./person");

const person = new Person("felipe");

//require("./modules/fs");

require('./modules/http')


console.log(person.sayName());
