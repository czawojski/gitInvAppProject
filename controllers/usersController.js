const db = require("../db/queries");

const links = [
  { href: "/", text: "Home" },
  { href: "/delete", text: "Delete" },
];

async function getModdies(req, res) {
  const items = await db.getAllModdies();
  res.render("moddy", { title: "Inventory Project", links: links, items: items });
}

async function getDaddies(req, res) {
  const items = await db.getAllDaddies();
  res.render("daddy", { title: "Inventory Project", links: links, items: items });
}

async function getCategories(req, res) {
  const items = await db.getAllCategories();
  res.render("index", { title: "Inventory Project", links: links, items: items });
}

async function deleteItemGet(req, res) {
  res.render("delete", { links: links });
}

async function deleteItemPost(req, res) {
  const { itemDel } = req.body;
  await db.deleteItem(itemDel);
  res.redirect("/");
}

async function addItemPost(req, res) {
  const { addItem, addQuantity, addPrice, addType, addCreator } = req.body;
  await db.addItemToInventory(addItem, addQuantity, addPrice, addType, addCreator);
  res.redirect("/");
}

module.exports = {
  getModdies,
  getDaddies,
  getCategories,
  deleteItemGet,
  deleteItemPost,
  addItemPost
};