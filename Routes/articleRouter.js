const express = require('express');
const router = express.Router();
const { createArticle, getAllArticles, deleteProduct, updateArticles } = require('../Controllers/articleController');

// Create a new article
router.post('/', createArticle);
router.get('/all',getAllArticles) ;
router.delete('/:id',deleteProduct);
router.put('/:id',updateArticles)   
    
module.exports = router;
