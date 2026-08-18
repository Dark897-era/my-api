const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "My API is working!",
    status: "online"
  });
});

app.get("/api/test", (req, res) => {
  res.json({
    message: "API test successful"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`API running on port ${PORT}`);
});
