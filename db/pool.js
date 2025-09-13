// necessary connection information:

const { Pool } = require("pg");

module.exports = new Pool({
  host: process.env.HOST, // or wherever the db is hosted
  user: process.env.USER,
  // database: process.env.DATABASE, // not working 9-8-25
  database: "inventory", // 9-8-25 this works, but not environment variable
  // password: process.env.PASSWORD, // 9-8-25 IS THIS NEEDED?
  port: process.env.PORT // The default port
});

  // WORKS
  // host: "localhost", // or wherever the db is hosted
  // user: "czawojski",
  // database: "top_users",
  // password: "1234",
  // port: 5432 // The default port