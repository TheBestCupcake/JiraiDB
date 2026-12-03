const pgp = require('pg-promise')();
const cn = {localhost: 'localhost', port: 5432, database: 'jiraiDB', user: 'postgres', password: 'password'};
const db = pgp(cn);

async function dbGetItemByID(id){
    try{
        const itemObject = await db.one(`SELECT * FROM items WHERE id = $1`, [id]);
        itemObject.imgURL = itemObject.imgKey ? `${process.env.R2_PUBLIC_URL}/${itemObject.imgKey}` : null;
        console.log(itemObject);
        return itemObject;
    }
    catch(e){
        console.log("ERROR CAUGHT");
        console.log(e);
    }
}

async function dbGetAllItems(){
    try{
        const itemList = await db.any(`SELECT * FROM items`, [true]);
        const itemListURL = itemList.map(item => ({...item, imgURL: item.imgKey ? `${process.env.R2_PUBLIC_URL}/${item.imgKey}`: null}));
        return itemListURL;
    }
    catch(e){
        console.log("ERROR CAUGHT");
        console.log(e);
    }
}

async function dbGetSearchedItems(query){
    try{
        const itemList = await db.any(`SELECT * FROM items WHERE id ILIKE '%$1%'`, [query]);
        const itemListURL = itemList.map(item => ({...item, imgURL: item.imgKey ? `${process.env.R2_PUBLIC_URL}/${item.imgKey}`: null}));
        return itemListURL;
    }
    catch(e){
        console.log("ERROR CAUGHT");
        console.log(e);
    }
}

async function dbGetItemsByCategory(category){
    try{
        const itemList = await db.any(`SELECT * FROM items WHERE category = $1`, [category]);
        const itemListURL = itemList.map(item => ({...item, imgURL: item.imgKey ? `${process.env.R2_PUBLIC_URL}/${item.imgKey}`: null}));
        return itemListURL;
    }
    catch(e){
        console.log("ERROR CAUGHT");
        console.log(e);
    }
}

async function dbGetItems({category, search, limit, page}){
    try{
        let query = `SELECT * FROM items WHERE 1=1`;

        const values = [];

        //category filter
        if (category && category !== "all") {
            values.push(category);
            query += ` AND category = $${values.length}`;
        }

        //Search filter
        if (search && search.trim() !== "") {
            values.push(`%${search}%`);
            query += ` AND id ILIKE $${values.length}`;
        }

        //Limit filter
        if (limit && !isNaN(limit)) {
            values.push(parseInt(limit));
            query += ` ORDER BY id LIMIT $${values.length}`;
        }

        //Page filter
        if (page && !isNaN(page)) {
            values.push((parseInt(page) - 1) * parseInt(limit));
            query += ` OFFSET $${values.length}`;
        }

        const itemList = await db.any(query, values);
        const itemListURL = itemList.map(item => ({...item, imgURL: item.imgKey ? `${process.env.R2_PUBLIC_URL}/${item.imgKey}`: null}));
        return itemListURL;

    }
    catch(e){
        console.log("ERROR CAUGHT");
        console.log(e);
    }
}

async function dbGetNumberOfPages({category, search, limit}){
    try{
        let query = `SELECT COUNT(*) AS total FROM items WHERE 1=1`;

        const values = [];

        //category filter
        if (category && category !== "all") {
            values.push(category);
            query += ` AND category = $${values.length}`;
        }

        //Search filter
        if (search && search.trim() !== "") {
            values.push(`%${search}%`);
            query += ` AND id ILIKE $${values.length}`;
        }

        const result = await db.one(query, values);
        return Math.ceil(result.total / parseInt(limit));
    }
    catch(e){
        console.log("ERROR CAUGHT");
        console.log(e);
    }
}

async function dbAddPendingItem(title, description, category, imgPath){
    try{
        db.none(`INSERT INTO items VALUES ($1, $2, $3, $4)`, [title, description, category, imgPath]).then(() => {
            console.log("Successfully added image");
        })
    }
    catch(e){
        console.log("ERROR CAUGHT");
        console.log(e);
    }
}

async function dbCompletePendingItem(title){
    try{
        await db.none(`UPDATE items SET status = $1 WHERE id = $2`, ['completed', title]);
    }
    catch(e){
        console.log("Error Caught");
        console.log(e);
    }
}

module.exports = {
    dbGetItemByID,
    dbGetAllItems,
    dbGetSearchedItems,
    dbGetItems,
    dbAddPendingItem,
    dbCompletePendingItem,
    dbGetItemsByCategory,
    dbGetNumberOfPages,
}