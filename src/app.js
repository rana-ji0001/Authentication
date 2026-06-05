const express = require('express')
const app = express();
const cookieParser = require("cookie-parser");
const authRoutes = require('./routes/auth.router');
const postRoutes = require('./routes/post.routes');




app.use(cookieParser());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);


module.exports = app