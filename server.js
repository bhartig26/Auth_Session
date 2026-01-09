const express = require("express");
const app = express();
const session = require("express-session");

PORT = 3000;

//to read from data
app.use(express.urlencoded({ extended: true }));

//session middleware
app.use(
  session({
    secret: "mySecretKey",
    resave: false,
    saveUninitialized: false
  })
);

app.set("view engine", "ejs");

//routes
const authRoutes = require("./routes/authRoutes");
app.use("/auth", authRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});
