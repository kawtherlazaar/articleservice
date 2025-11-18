const Articl = require('../Models/article');

// Create a new article     
const createArticle = async (req, res) => {
  try {
    const article = new Articl(req.body);
    await article.save();
    res.status(201).json(article);

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
 const getAllArticles = async (req, res) => {
  try {
    const articles = await Articl.find();
    res.json(articles);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
const updateArticles = async (req, res) => {
  try {
    const updated = await Articl.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) {
      return res.status(404).json(article);
    }
    res.json(res.json(updated));
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
const deleteProduct = async (req, res) => {
  try {
    const deleted = await Articl.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json(article);
    }
    res.json({ message: "Produit supprimé avec succès" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


module.exports = {
  createArticle ,getAllArticles,updateArticles ,deleteProduct
};