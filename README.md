# Aulao Node.js

Projeto criado para praticar conceitos fundamentais do Node.js e Express.

## 📚 Objetivo

Este projeto foi desenvolvido com fins de estudo, explorando recursos nativos do Node.js e a construção de uma API simples utilizando Express e MongoDB.

## 🚀 Tecnologias Utilizadas

* Node.js
* Express
* MongoDB
* Mongoose
* Dotenv

## 📂 Conceitos Praticados

### Módulos Nativos do Node.js

Durante o desenvolvimento foram realizados testes e exemplos utilizando:

* **fs (File System)**: leitura, escrita e manipulação de arquivos.
* **path**: manipulação de caminhos de arquivos e diretórios.
* **http**: criação de um servidor HTTP sem utilização de frameworks.

### Servidor HTTP Nativo

Foi criado um servidor simples utilizando o módulo nativo `http` para compreender melhor o funcionamento das requisições e respostas antes da utilização do Express.

### API REST com Express

Também foi desenvolvida uma pequena API REST para gerenciamento de usuários, contendo operações básicas de CRUD.

## 🔧 Funcionalidades

### Criar usuário

```http
POST /users
```

### Listar usuários

```http
GET /users
```

### Buscar usuário por ID

```http
GET /users/:id
```

### Atualizar usuário

```http
PATCH /users/:id
```

### Remover usuário

```http
DELETE /users/:id
```

## 📦 Estrutura do Usuário

```json
{
  "firstName": "Felipe",
  "lastName": "Lima",
  "email": "felipe@email.com",
  "password": "1234567"
}
```

## ⚙️ Instalação

Clone o repositório:

```bash
git clone https://github.com/seu-usuario/seu-repositorio.git
```

Instale as dependências:

```bash
npm install
```

Configure o arquivo `.env`:

```env
MONGODB_URI=sua_string_de_conexao
```

Inicie a aplicação:

```bash
npm run dev
```



## 👨‍💻 Autor

Desenvolvido para fins de estudo e prática de Node.js e Express. Feito atraves do porfessor Felipe Rocha do fullstack club 
