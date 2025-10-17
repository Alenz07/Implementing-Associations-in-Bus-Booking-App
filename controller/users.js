const users = require("../models/users")

add_user = async(req,res)=> {
    const{name,email} = req.body
    try {
        const add = await users.create({
            name:name,email:email
        
        })
        res.send("its working")
    } catch (error) {
        console.log(error)
    }
}

module.exports = {add_user}