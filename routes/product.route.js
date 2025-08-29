const express = require("express");

const router = express.Router();
const {
  getProducts,
  postProduct,
  productById,
  updateProduct,
  deleteProduct
} = require("../controllers/product.controller.js");

router.get("/", getProducts);

router.post("/", postProduct);

router.get("/:id", productById);

router.put("/:id", updateProduct);

router.delete("/:id", deleteProduct);

module.exports = router;
