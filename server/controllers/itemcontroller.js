const {dbGetItemByID, dbGetAllItems, dbGetSearchedItems, dbAddPendingItem, dbCompletePendingItem, dbGetItemsByCategory, dbGetItems, dbGetNumberOfPages} = require("../utils/itemsDB");
const { putUrl } = require("../utils/r2Services");

exports.getItemsFromDatabase = async (req, res) => {
    const {category, q, limit, page} = req.query;

    const pages = await dbGetNumberOfPages({category: category, search: q, limit: limit});
    const itemList = await dbGetItems({category: category, search: q, limit: limit, page: page});
    return res.status(200).json({itemList: itemList, pages: pages});
}

exports.uploadItem = async (req, res) => {
    const {title, description, category, fileType} = req.body;

    if(!title, !description, !category, !fileType) {
        return res.status(400).json({
          success: false,
          message: "title description and category are required.",
      });
    }
    const key = crypto.randomUUID();
    const presignedURL = await putUrl(key, fileType);

    await dbAddPendingItem(title, description, category, key);


    return res.status(200).json({
        success: true,
        url: presignedURL,
    });
}

exports.completeUpload = async (req, res) => {
    const {title, success} = req.body;

    if(!title, !success){
        return res.status(400).json({
            success: false,
            message: "File Upload Failed."
        });
    }

    await dbCompletePendingItem(title);

    return res.status(200).json({success: true, message: "Database marked as complete"});
}