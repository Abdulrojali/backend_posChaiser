const app = require("express")
const RouterChaiser = app.Router()
const { getAllChasier,registersControllers,loginControllers } = require("../controllers/chaiser")

RouterChaiser.get("/",getAllChasier)
RouterChaiser.post("/",registersControllers)
RouterChaiser.put("/",loginControllers)

module.exports = RouterChaiser