var express = require('express');
var router = express.Router();
const { ProductController } = require('../controllers/ProductController');
const productController = new ProductController()


router.get('/', productController.getProds);
router.get('/product/:id', productController.getProd)

module.exports = router;
