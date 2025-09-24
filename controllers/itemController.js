const Item = require("../models/itemModel");

// Create a new item
const createItem = async (req, res) => {
  
  const { title, description, complited } = req.body;

  const itemObj = {
    title,
    description,
    isComplited: complited,
  };

  const newItem = new Item(itemObj);
  try {
    const item = await newItem.save();
    res.status(200).json({
      status: 200,
      message: "New Item Created!",
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: "Error creating item",
    });
  }
};

// Get all items
const getAllItems = async (req, res) => {
  try {
    const items = await Item.find({ isDelete: false });
    res.status(200).json({
      status: 200,
      message: "Items fetched successfully",
      data: items,
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: "Error fetching items",
    });
  }
};

// Get a single item by ID
const getItemById = async (req, res) => {
  const itemId = req.params.id;
  try {
    const item = await Item.findById(itemId);
    if (!item) {
      return res.status(404).json({
        status: 404,
        message: "Item not found",
      });
    }
    res.status(200).json({
      status: 200,
      message: "Item fetched successfully",
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: "Error fetching item",
    });
  }
};

// Delete an item
const deleteItem = async (req, res) => {
  const itemId = req.params.id;
  try {
    await Item.deleteOne({ _id: itemId });
    res.status(200).json({
      status: 200,
      message: "Item deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: "Error deleting item",
    });
  }
};

// Soft delete an item (Mark as deleted)
const softDeleteItem = async (req, res) => {
  const itemId = req.params.id;
  try {
    const item = await Item.findById(itemId);
    if (!item) {
      return res.status(404).json({
        status: 404,
        message: "Item not found",
      });
    }
    item.isDelete = true;
    await item.save();
    res.status(200).json({
      status: 200,
      message: "Item soft deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: "Error soft deleting item",
    });
  }
};

// Update an item
const updateItem = async (req, res) => {
  const itemId = req.params.id;
  const { title, description, complited } = req.body;

  try {
    const item = await Item.findById(itemId);
    if (!item) {
      return res.status(404).json({
        status: 404,
        message: "Item not found",
      });
    }
    item.title = title;
    item.description = description;
    item.isComplited = complited;

    const updatedItem = await item.save();
    res.status(200).json({
      status: 200,
      message: "Item updated successfully",
      data: updatedItem,
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: "Error updating item",
    });
  }
};

module.exports = {
  createItem,
  getAllItems,
  getItemById,
  deleteItem,
  softDeleteItem,
  updateItem,
};
