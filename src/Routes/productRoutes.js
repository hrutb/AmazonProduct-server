 
 
 const express = require('express');
 
const router = express.Router();

 const {sendProducts,sendProductById, updateProduct, deleteProduct, createProduct} = require('../Controlller/productController'); 




 router.get('/', sendProducts); 
 router.post('/',createProduct); 
 router.get('/:id', sendProductById);
 router.delete('/:id', deleteProduct);
 router.patch('/:id', updateProduct);


 module.exports = router;
