import express from "express";
import upload from "./upload.ts"
import path from "path";
import cors from "cors";

const app = express();
app.use(cors());
const port = 3000;

app.get('/', (req, res) => {
    res.send("Hello World!");
    console.log("Response sent!");
});

app.post('/submit-task', upload.single('file') ,(req, res) => {
    console.log("Uploading...")
    console.log(req.file);
    res.json({message:'File uploaded successfully!'});
});

app.listen(port, () => {
    console.log(`App running on port http://localhost:${port}`);
})