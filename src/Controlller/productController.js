const products = [
  {
    id: '1',
    title: 'Wireless Headphones',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e',
    description: 'Over-ear wireless headphones with noise cancellation and 20-hour battery life.',
    price: 59.99
  },
  {
    id: '2',
    title: 'Smart Watch',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30',
    description: 'Fitness tracking smartwatch with heart rate monitor and sleep tracking.',
    price: 89.99
  },
  {
    id: '3',
    title: 'Running Shoes',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff',
    description: 'Lightweight running shoes with breathable mesh and cushioned sole.',
    price: 45.00
  },
  {
    id: '4',
    title: 'Backpack',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62',
    description: 'Durable travel backpack with laptop compartment and water-resistant fabric.',
    price: 34.99
  },
  {
    id: '5',
    title: 'Bluetooth Speaker',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1',
    description: 'Portable bluetooth speaker with deep bass and 12-hour playback.',
    price: 29.99
  },
  {
    id: '6',
    title: 'Sunglasses',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f',
    description: 'UV-protection polarized sunglasses with lightweight frame.',
    price: 19.99
  }
];







function sendProducts(req,res){ 
    try{ 
         res.status(200).json({ 
              success:true,
              data:products 
         })

      }            
    catch {
           res.status(500).json({ 
                success:false ,
                message:'internal server error'
           })
       }
}


function sendProductById(req,res){
    try{ 
        let id = req.params.id ;
        let product = products.find(prod=>prod.id === id); 
        
          
            res.status(404).json({ 
                success:false ,
                message:`Product with id ${getIndex} is not found..!`
              })
                 
             
           res.status(200).json({ 
                 success:true, 
                 data:product
             }) 
             

       }catch(err){ 
          res.status(500).json({ 
                success:false ,
                message:'internal server error',
                error:err.message
          })
       }
}




function createProduct(req,res){ 
                 
             try{ 
               let {title,image,description,price} = req.body;
                
               if(!title || !image || !price){ 
                       res.status(400).json({ 
                           success:true ,
                            message:'title, image or price is required'
                       })
               } 

                let newObj ={ 
                         title,
                         image,
                         price,
                         description,
                         id:products.length.toString()
                   }
                   
                   products.push(newObj);

                   res.status(201).json({ 
                           success:true,
                           data:newObj,
                           message:'new product added'
                   })
                 
            }catch(err){ 
                      res.status(500).json({
                          success:false ,
                          message:'internal server error',
                          error:err.message
                      })   
            }
}




function deleteProduct(req,res){ 
              let id  =req.params.id ;
              let getIndex = products.findIndex(ele=>ele.id === id);

        try{  
             if(getIndex === -1){ 
                       res.status(404).json({ 
                              success:false ,
                              message:`Product with id ${getIndex} is not found`
                       })
             }  

             products.splice(getIndex,1);
    
             res.status(200).json({ 
                    success:true ,
                    data:products
              })

         }catch(err){ 
               res.status(500).json({ 
                      success:false ,
                      message:'Internal server error',
                      error:err.message
                   })               
         }

}

function updateProduct(req,res){ 
        
             let id = req.params.id ;
         let {title, image, description,price} = req.body;
      try{ 
         let getIndex = products.findindex(ele=>ele.id===id);
         
            if(!title || !image || !description || !price ){ 
                      res.status(400).json({ 
                             success:false ,
                              message:"title,image, description or price is required"
                      })
            }

         if(getIndex === -1){ 
               res.status(404).json({ 
                     success:false ,
                      message:`product with id ${id} is not found...!`
               })
         } 
             
         products[getIndex] = updateObj;

               let updateObj = { 
                          ...products[getIndex],
                          ...req.body ,
                          updateAt:Date.now().toString()
                       }
               res.status(200).json({ 
                    success:true ,
                     data: products        
                })
              
        }catch(err){ 
           res.status(500).json({ 
                  success:false ,
                  message:'Internal server error',
                  error:err.message
           })
        }
}




module.exports = { 
                 sendProducts,sendProductById,updateProduct,deleteProduct,
                 createProduct
               }