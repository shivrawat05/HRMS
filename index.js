const express = require("express");
const app = express();

// Middlewares

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.listen(8000, () => {
  console.log(`Server is up and running on 8000`);
});
