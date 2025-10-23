const express = require("express");
const mongodb = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI);

const veiwer = mongodb.model("veiwer", new mongodb.Schema({name: String}));
const winner = mongodb.model("winner", new mongodb.Schema({name: String, time: String}));

app.get(
  "/veiwer/get",
  async (req, res) => {
    res.json(await viewer.find());
  }
);

app.post(
  "/veiwer/regist",
  async (req, res) => {
    const veiwer = new veiwer(req,body);
    await user.save();
    res.json(user);
});

