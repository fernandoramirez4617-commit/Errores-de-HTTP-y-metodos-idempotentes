const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());

// Ruta principal
app.get("/", (req, res) => {
  res.send("Tarea 1 Primer servicio web");
});

// Crear usuario (POST)
app.post("/usuario", (req, res) => {
  const { nombre, edad } = req.body;

  if (!nombre || !edad) {
    return res.status(400).json({ error: "Faltan datos: nombre y edad son obligatorios" });
  }

  res.status(201).json({ 
    mensaje: "Usuario creado con éxito", 
    usuario: { nombre, edad } 
  });
});

// Actualizar usuario (PUT)
app.put("/usuario/:id", (req, res) => {
  const { id } = req.params;
  const { nombre, edad } = req.body;

  if (!nombre || !edad) {
    return res.status(400).json({ error: "Faltan datos: nombre y edad son obligatorios" });
  }

  if (isNaN(id)) {
    return res.status(400).json({ error: "El id debe ser un número" });
  }

  res.json({ 
    mensaje: `Usuario con id ${id} actualizado`, 
    usuario: { nombre, edad } 
  });
});

// Eliminar usuario (DELETE)
app.delete("/usuario/:id", (req, res) => {
  const { id } = req.params;

  if (isNaN(id)) {
    return res.status(400).json({ error: "El id debe ser un número" });
  }

  res.json({ mensaje: `Usuario con id ${id} eliminado` });
});

// Manejo de rutas inexistentes (404)
app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});

// Manejo de errores internos (500)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Error interno del servidor" });
});

// Iniciar servidor
app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});

