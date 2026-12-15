import express from "express";
import {config} from "./config";

const app = express();

app.get("/", (req, res) => {
    res.json({ message: "Kupa server is running!" });
});

app.listen(config.port, () => {
    console.log(`Server is running on   http://localhost:${config.port}`);
});
