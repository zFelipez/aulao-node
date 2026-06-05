const http = require("http");

//porta em que vai estar disponivel
const port = 8080;

//criar o servidor em si
//req : objeto da requisição
//res: objeto da resposta
const server = http.createServer((req, res) => {
  if (req.url === "/home") {
    res.writeHead(200, { "Content-Type": "text/html" }); //diz qual o tipo de conteudo que esta enviando
    res.end("<h1> Home page </h1>");
  }

  if (req.url === "/users") {
    const users = [
      {
        user: "felipe",
        email: "felipe@email.com",
      },
      {
        name: "joao",
        email: "jane@email.com",
      },
    ];

    res.writeHead(200, { "Content-Type": "application/json" });

    res.end(JSON.stringify(users));
  }
});

//subir o servidor

server.listen(port, () => {
  console.log("Rodando na porta:", port);
});
