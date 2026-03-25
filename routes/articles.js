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

router.get("/:id", async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article) {
      return res.status(404).json({ message: "Article not found" });
    }

    res.json(article);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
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
