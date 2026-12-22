
const Chasier = require("../models/Chaiser")
const bcrypt = require('bcrypt');

const loginControllers = async (req,res)=>{
    try{
        const {username,password} = req.body 

        if(!username || !password){
            res.status(301).json({massage:"username and passwod is required !!",status:301})
        }
        else{
            // cari username di database
            const findUsername = await Chasier.findOne({
                where:{username:username}

            })
            // jika usernaem tidak di temukkan
            if(!findUsername){
               
                res.status(404).json({massage:"not found username, please try again!!"})
            }
            // jika di temukkan
            
            else{

                    const matchingPasword =await bcrypt.compare(password,findUsername.password)
                // jika tidak sesuai
                    if(!matchingPasword){
                    res.status(404).json({
                        massage:"invalid login not match password",
                        status:404,
                    })
                      
                }
                // jika sesuai
                else{
                res.status(200).json({
                    massage:"login sukses",
                    data:findUsername.idChasier,
                    name:findUsername.name
                })
                }

            }
        }
    }
    catch(Err){
        console.log(Err)
        res.status(400).json({massage:Err.massage})
    }
}

const registersControllers=async(req,res)=>{
    try{
        const {username,password}=req.body
        const salt = 10;
        const hasingPassword = await bcrypt.hash(password,salt)
        if(!username || !password){
            res.status(301).json({massage:"not found body"})
        }
        else{
          const createUsers= await Chasier.create({name:username, username,password:hasingPassword})
          res.status(201).json({
            massage:"akun berhasil dibuat",
            status:201,
            data:createUsers
          })
          console.log("data password setelah di push ke db :",createUsers.password)
        }
    }
    catch(err){
        console.log(err)
        res.status(400).json({massage:err})
    }
}

const getAllChasier =async(req,res)=>{
    try{
        const getUser = await Chasier.findAll()
        res.status(200).json({
            massage:"sukses get all Chasier",
            data:getUser,
            status:200
        })
    }
    catch(Err){
        res.status(403).json({
            massage:Err.massage,
            status:403
        })
    }
}

module.exports={loginControllers,registersControllers,getAllChasier}