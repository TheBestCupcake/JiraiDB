const express = require('express');
const router = express.Router();

const {getItem, getAllOrSearchedItems, getItemByCategory, uploadItem, completeUpload, getItemsFromDatabase} = require("../controllers/itemcontroller");


//router.get(Clothes/"path", response value);

router.get("/", getItemsFromDatabase);


module.exports = router;