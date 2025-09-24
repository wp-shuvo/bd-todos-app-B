const express = require("express");
const router = express.Router();
const itemController = require("../controllers/itemController");

router.post("/create", itemController.createItem);
router.get("/all", itemController.getAllItems);
router.get("/:id", itemController.getItemById);
router.delete("/delete/:id", itemController.deleteItem);
router.delete("/soft-delete/:id", itemController.softDeleteItem);
router.patch("/update/:id", itemController.updateItem);

module.exports = router;
