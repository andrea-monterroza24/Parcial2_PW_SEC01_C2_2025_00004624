const express = require("express");
const app = express();
const cuentasRoutes = require("./rutas/cuentas-rutas.js");

app.use(express.json());
app.use("/", cuentasRoutes);

const PORT = 3130;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
