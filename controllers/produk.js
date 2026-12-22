

const Product = require("../models/produk")

const getAllProducts=async(req,res)=>{
    try{
        const getProduct = await Product.findAll()
        if(!getProduct){
            res.status(301).json({
                massage:"not found data",
                status:301
            })
        }
        else{
            res.status(200).json({
                massage:"sukses get data product",
                data:getProduct,
                status:200
            })
        }
    }
    catch(err){
        res.status(401).json({
            massage:err.massage
        })
    }
}


const addNewProduct = async(req,res)=>{
    try{
        const {name,price,qty}=req.body
        if(!name || !price || !qty ){
            res.status(301).json({
                massage:"not found body",
                status:301
            })
        }
        else{
            const newProduct = await Product.create({namaProduk:name,harga:price,stock:qty,userId:req.params.id})
            res.status(200).json({
                massage:"sukses tambah Product baru",
                status:200,
                data:newProduct,
              
            })
        }
    }
    catch(err){
        console.log(err)
              res.status(401).json({
            massage:err
        })
    }
}

const updateProduct=async(req,res)=>{
    try{
             const {name,price,qty}=req.body
                    if(!name || !price || !qty ){
            res.status(301).json({
                massage:"not found body",
                status:301
            })
        }
        else{
           const findIdAndUpdateProduct=await Product.findByPk(req.params.id)
           if(!findIdAndUpdateProduct){
            res.status(301).json({
                massage:"not match data product, please try againts"
            })
           } 
           else{
            await findIdAndUpdateProduct.update({namaProduk:name,harga:price,stock:qty})
            res.status(200).json({
                massage:"sukses update perubahan",
                status:200,
                data:findIdAndUpdateProduct
            })
           }

        }
    }
    catch(err){
              res.status(401).json({
            massage:err.massage
        })
    }
}


const deletingProduct = async (req,res)=>{
    try{
        console.log(req.params.id)
                  const deletingProductById=  await Product.destroy({where:{idProduk:req.params.id}});
                  if(deletingProductById.length ==0){
                    res.status(404).json({massage:"product kosong"})
                  }
                  else{
                                res.status(200).json({
                massage:"sukses delete product",
            })
                  }

    }
    catch(err){
        console.log(err)
        res.status(401).json({
            massage:err.massage
        })
    }
}


module.exports={getAllProducts,addNewProduct,updateProduct,deletingProduct}