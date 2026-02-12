var express = require("express");
var app = express();

app.get("/", (req, res) => {
    res.send("Bienvenido a la API de Reciclaje");
});

app.listen(3000, () => {
    console.log("El servidor esta corriendo en el puerto 3000");
});