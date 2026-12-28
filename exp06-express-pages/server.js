import express from "express";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();

async function sendPage(fileName, res) {
  try {
    const html = await readFile(path.join(__dirname, "public", fileName), "utf8");
    res.status(200).type("html").send(html);
  } catch (error) {
    console.error(error);
    res.status(500).send("Unable to load page");
  }
}

app.get("/", (req, res) => sendPage("index.html", res));
app.get("/about", (req, res) => sendPage("about.html", res));
app.get("/contact", (req, res) => sendPage("contact.html", res));
app.use((req, res) => res.status(404).send("Page not found"));

app.listen(3000, () => console.log("Open http://localhost:3000"));
