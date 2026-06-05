const { error } = require("console");
const fs = require("fs");

const path = require("path");

//Criar uma pasta
fs.mkdir(path.join(__dirname, "/test"), {}, (error) => {
  if (error) {
    console.log(error);
    return;
  }

  console.log("Pasta criada com sucesso ");
});

//criar um arquivo

fs.writeFile(
  path.join(__dirname, "/test", "test.txt"),
  "hello node",
  (error) => {
    if (error) {
      console.log(error);
      return;
    }

    console.log("aruivo criado com sucesso");
  },
);

//adicionar coisas ao arquivo

fs.appendFile(path.join(__dirname, "test.txt"), "hello world", (error) => {
  if (error) {
    console.log(error);
    return;
  }

  console.log("COnteudo adicionado com sucesso no arquivo");
});


// ler arquivos 

fs.readFile(
  path.join(__dirname, "/test", "test.txt"),
  "utf-8",
  (error, data) => {
    if (error) {
      console.log(error);

      return;
    }

    console.log(data);
  },
);
