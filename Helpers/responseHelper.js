const prepareResponse = (res, contentType) => {
  res.status(200);
  res.set({
    "Content-Type": contentType,
    "Cache-Control": "no-store",
  });
};

module.exports = { prepareResponse };
