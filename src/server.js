const express = require("express");
const app = express();

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("CI/CD Pipeline with GitHub Actions and Heroku is working!");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});