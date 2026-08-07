require("dotenv").config();

const express = require("express");

const companyRoutes = require("./routes/companies");
const recommendRoutes = require("./routes/recommend");
const userRoutes = require("./routes/users");
const seedRoutes = require("./routes/seed");
const friendRoutes = require("./routes/friends");

const app = express();

app.use(express.static("public"));

app.use("/", seedRoutes);
app.use("/", userRoutes);
app.use("/", recommendRoutes);
app.use("/", companyRoutes);
app.use("/", friendRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});