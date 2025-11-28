import express from "express";
import { nanoid } from "nanoid";
import dotenv from "dotenv";
import connectDB from "./src/config/mongoose.config.js";
import short_url from "./src/routes/short_url.route.js";
import user_routes from "./src/routes/user.routes.js";
import auth_routes from "./src/routes/auth.routes.js";
import { redirectFromShortUrl } from "./src/controller/shorturl.controller.js";
import { errorHandler } from "./src/utile/errorhandler.js";
dotenv.config({ path: "./.env" });
import cors from "cors"
import { attachUser } from "./src/utile/attachUser.js";
import cookieParser from "cookie-parser"
// import User from "./src/models/user.model.js";

const app = express();

// app.use(
//   cors({
//     // origin: "http://localhost:5175", // your React app's URL (Vite)
//     origin: ["http://localhost:5173", "http://localhost:5174", "http://localhost:5175", "http://localhost:3000", "http://127.0.0.1:5173"],
//     credentials: true, // 👈 required for cookies
//   })
// );

app.use(
  cors({
    origin: true,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);


// app.use(cors())
// // body parse use krna h ya prompt me data use krna h to
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser())
app.use(attachUser)

app.use("/api/user", user_routes);
app.use("/api/auth", auth_routes);
app.use("/api/create", short_url);
app.get("/:id", redirectFromShortUrl);

app.use(errorHandler);

app.listen(3006, () => {
  connectDB();
  console.log("Server is running on http://localhost:3006");
});
