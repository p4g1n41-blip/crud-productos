const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Servir archivos del frontend
app.use(express.static("public"));

// Conexión a MongoDB Atlas
mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log("MongoDB conectado"))
.catch((err) => console.log(err));

// Rutas API
app.use("/api/productos", require("./routes/productos"));

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});