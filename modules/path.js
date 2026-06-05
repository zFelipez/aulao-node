const path = require("path");

//Pega o nome do arquivo atual
console.log(path.basename(__filename));

//Pega o diretorio atual
console.log(path.dirname(__filename));

//pega a extensão do aquivo atual
console.log(path.extname(__filename));

console.log(path.parse(__filename));

//Juntar caminhos
console.log(path.join(__dirname, "test", "outro-arquivo"));
