import cookieParser from "cookie-parser";
import express from "express";
import authRouter from "./routes/auth.route.js";
import urlRouter from "./routes/url.route.js";
const app = express();

app.use(express.json());
app.use(cookieParser());

app.use("/auth", authRouter);
app.use("/url", urlRouter);

app.listen(3000, () => {
  console.log("server is running on port 3000");
});

app.get("/", (req, res) => {
  res.send("hii");
});
