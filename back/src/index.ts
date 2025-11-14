import express from "express";
import connectDB from "./config/db.js";
import dotenv from "dotenv";

import businessRoutes from "./routes/business.routes.js";
import clientRoutes from "./routes/client.routes.js";
import productRoutes from "./routes/products.routes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();
app.use(express.json());

app.use("/business", businessRoutes);
app.use("/client", clientRoutes);
app.use("/product", productRoutes);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});


