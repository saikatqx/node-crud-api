require("dotenv").config(); 
const express = require("express");
const mongoose = require("mongoose");
const Product = require("./models/product.model.js");
const ProductRoute = require("./routes/product.route.js");
const auth = require("./middlewares/auth");
const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("hello World");
});

app.use("/api/products",auth,ProductRoute);

mongoose
  .connect(
    "mongodb+srv://bhowmikflamingostech:UMb3R1PypoxbYQZF@backenddb.bo6i9.mongodb.net/Node-Api?retryWrites=true&w=majority&appName=BackendDB"
  )
  .then(() => {
    console.log("connected to database");
    app.listen(3000, () => {
      console.log("Server is running on port 3000");
    });
  })
  .catch(() => {
    console.log("Connection Failed");
  });
