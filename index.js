const express = require("express")

const app = express();

app.get("/", (req, res) => {
    res.send("This is My Home")
})

app.get("/about",  (req, res) => {
    res.set("This is about")
})

app.listen(3005, () => {
    console.log("My server is : http://localhost:3005")
})