const express = require("express")
const path = require("path")

const app = express();

app.use(express.static(path.join(__dirname, 'public')))

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "index.html"))
})

app.get("/menu", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "menu.html"))
})

app.get("/special", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "special.html"))
})

app.get("/about", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "about.html"))
})

app.get("/contact", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "contact.html"))
})

app.listen(3005, () => {
    console.log("My server is : http://localhost:3005")
})