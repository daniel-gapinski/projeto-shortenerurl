import express from "express";
import { router } from "./routes.js";
import cors from "cors";
import client from "./db/cassandra.js";

const app = express();
app.use(express.json());
app.use(cors());
app.set("trust proxy", true);

app.use(router);

async function dbConnection() {
    try {
        await client.connect();
        console.log("Conectado ao Cassandra!");

        app.listen(3333, () => {
            console.log("Servidor rodando!");
        });

    } catch (err) {
        console.error("Erro ao conectar ao banco de dados", err);
    }
}

dbConnection();
