const express = require("express");
const pagesRouter = require("./Routes/pages");

const app = express();

app.use("/", pagesRouter);

app.listen(3000, () => {
  console.log("Server is running!");
});
