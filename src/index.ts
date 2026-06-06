import express from "express";
import { connectMongoDB } from "./mongo";
import router from "./routes"
import dotenv from "dotenv";

dotenv.config();

connectMongoDB();

const app = express();
app.use(express.json());
app.use("/api/books", router);
app.listen(3000, () => console.log("El API (de libros) ha comenzado baby"));
