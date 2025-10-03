// importa o modulo express
const exepress = require("express");

// criar uma intância do express, que representa o aplicativo web
const app = exepress();

// define o numero da porta onde o servidor escutar requisições
const PORT = 8881;

// inicia o servidor, que fica "escutando" na porta definida
// sempre a ultima linha do código
app.listen(PORT, ()=>{
    console.log(`Servido rodando dentro da porta ${PORT}`);
});