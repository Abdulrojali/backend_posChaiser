const  app = require("express")
const routerTransaksi = app.Router()
const {newTransaksi,getTransaksi,getTransaksiByDateNow}=require("../controllers/transaksi")

routerTransaksi.get("/test",(req,res)=>{
    res.status(200).send("oke")
})
routerTransaksi.get("/",getTransaksi)
routerTransaksi.get("/dateNow",getTransaksiByDateNow)
routerTransaksi.post("/:id",newTransaksi)



module.exports=routerTransaksi