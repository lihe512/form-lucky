const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path"); // 添加这一行
require("dotenv").config();

const app = express();
app.use(cors()); // 允许前端跨域访问
app.use(express.json()); // 解析 JSON 请求体
app.use(express.static(path.join(__dirname, "dist")));

app.get("(.*)", (req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});
// 1. 连接数据库
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB Connected!"))
  .catch((err) => console.log("DB Connection Error:", err));

// 2. 定义数据模型 (Schema)
// 更新数据模型 (Schema)
const SubmissionSchema = new mongoose.Schema({
  firstName: String, // 名
  lastName: String, // 姓
  email: String, // 邮箱
  phone: String, // 手机号
  company: String, // 公司
  jobTitle: String, // 职位
  isDrawn: { type: Boolean, default: false },
  prize: String,
  createdAt: { type: Date, default: Date.now },
});

const Submission = mongoose.model("Submission", SubmissionSchema);

// 修改后的提交接口
app.post("/api/submit", async (req, res) => {
  try {
    // 使用解构赋值获取前端传来的多个字段
    const { firstName, lastName, email, phone, company, jobTitle } = req.body;

    const newEntry = new Submission({
      firstName,
      lastName,
      email,
      phone,
      company,
      jobTitle,
    });

    const saved = await newEntry.save();
    res.json({ success: true, id: saved._id });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});
// index.js 核心部分补全
const PRIZES = [
  { name: "iPhone 15", weight: 1 },
  { name: "iPad Mini", weight: 5 },
  { name: "Coffee Cup", weight: 20 },
  { name: "Coupon $5", weight: 30 },
  { name: "Thank You", weight: 44 },
];

// 抽奖逻辑
app.post("/api/draw", async (req, res) => {
  const { id } = req.body;
  try {
    const user = await Submission.findById(id);
    if (!user) return res.json({ success: false, message: "用户不存在" });
    if (user.isDrawn)
      return res.json({ success: false, message: "您已参加过抽奖" });

    // 权重随机算法
    const totalWeight = PRIZES.reduce((sum, p) => sum + p.weight, 0);
    let random = Math.random() * totalWeight;
    let prizeIndex = 0;
    for (let i = 0; i < PRIZES.length; i++) {
      if (random < PRIZES[i].weight) {
        prizeIndex = i;
        break;
      }
      random -= PRIZES[i].weight;
    }

    const result = PRIZES[prizeIndex];
    user.isDrawn = true;
    user.prize = result.name;
    await user.save();

    res.json({ success: true, prizeIndex: prizeIndex, prizeName: result.name });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});
// 4. 启动服务
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
