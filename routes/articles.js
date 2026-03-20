const express = require("express");
const router = express.Router();
const Article = require("../models/Article");

router.post("/", async (req,res)=>{
  const article = new Article(req.body);
  await article.save();
  res.json(article);
});

router.get("/", async (req,res)=>{
const articles = await Article.find();
res.json(articles);
});

router.put("/:id", async (req,res)=>{
const article = await Article.findByIdAndUpdate(
req.params.id,
req.body,
{new:true}
);
res.json(article);
});

router.delete("/:id", async (req,res)=>{
await Article.findByIdAndDelete(req.params.id);
res.json({message:"Article deleted"});
});

module.exports = router;
