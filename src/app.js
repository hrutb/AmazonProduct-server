  const express = require('express');

  const cors = require('cors');

 


  const productRoutes = require('./Routes/productRoutes');



  const app = express();
   
  app.use(express.json());

  app.use(cors({ 
        origin:'*', 
         method:['GET', 'PATCH',"PUT","DELETE","POST"]
  }))
 

  app.use('/api/products',productRoutes);


  app.use((req,res)=>{ 
          res.status(404).json({ 
                 success:false ,
                 message:'Product routes not found...!'
          })
  })



  module.exports = app ;

