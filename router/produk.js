const app = require("express")
const routerProduk = app.Router()

const {getAllProducts,addNewProduct, updateProduct, deletingProduct} = require("../controllers/produk")

routerProduk.get("/",getAllProducts)
routerProduk.post("/:id",addNewProduct)
routerProduk.put("/:id",updateProduct)
routerProduk.delete("/:id",deletingProduct)

module.exports=routerProduk