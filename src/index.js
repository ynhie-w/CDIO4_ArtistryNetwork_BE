require("dotenv").config();
BigInt.prototype.toJSON = function () {
    return this.toString();
    };
    const testGeminiApiConnection = async () => {
    console.log("-> Đang kiểm tra kết nối Gemini API...");
    try {
        const response = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models?key=" +
            process.env.GEMINI_API_KEY
        );
        if (response.ok) {
        console.log(
            "-> KIỂM TRA KẾT NỐI THÀNH CÔNG (Mã: " + response.status + ")"
        );
        // const data = await response.json();
        // console.log("-> Các mô hình được trả về:", data.models.length);
        } else {
        console.log("-> KIỂM TRA KẾT NỐI THẤT BẠI (Mã: " + response.status + ")");
        const text = await response.text();
        console.log("-> Phản hồi chi tiết:", text);
        }
    } catch (e) {
        console.error("-> LỖI KẾT NỐI MẠNG THÔ:", e.message);
    }
};
// index.js
const express = require("express");
const cors = require("cors");
const path = require("path");

const { PrismaClient } = require("../prisma/src/generated/client");

const app = express();
const prisma = new PrismaClient();
const port = 3000;

const chatbotRouter = require("./router/chatbotRouter");

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/public", express.static("public"));

app.use("/api", require("./router/api"));

app.use("/api/chatbot", chatbotRouter({ prisma }));

app.get("/", (req, res) => {
    res.send("Hello, Express.js!");
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
