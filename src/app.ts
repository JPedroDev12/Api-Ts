import express from "express";
import MarketRoutes from "../src/Routes/marketsRoutes"
import ProductRoutes from "../src/Routes/productsRoutes"

const app = express();
const port = 3000;

app.use(express.json())

app.use("/markets", MarketRoutes)
app.use("/products", ProductRoutes)

app.listen(port, () => {
    console.log(`Servidor porta ${port}`);
})