const express = require("express");
const path = require("path");
const { prepareResponse } = require("../Helpers/responseHelper");

const router = express.Router();

router.get("/homepage", (req, res) => {
  prepareResponse(res, "text/html");
  res.sendFile(path.join(__dirname, "..", "homepage.html"));
});

router.get("/aboutpage", (req, res) => {
  prepareResponse(res, "text/html");
  res.sendFile(path.join(__dirname, "..", "html", "aboutpage.html"));
});

router.get("/contactpage", (req, res) => {
  prepareResponse(res, "text/html");
  res.sendFile(path.join(__dirname, "..", "html", "contactpage.html"));
});

router.get("/users", (req, res) => {
  prepareResponse(res, "application/json");
  res.sendFile(path.join(__dirname, "..", "DB", "users.json"));
});

module.exports = router;
