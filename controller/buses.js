const buses = require("../models/buses")
create_Bus =async(req,res)=>{
const{busNumber,totalSeats,availableSeats} = req.body
try {
const add_bus = await  buses.create({
    busNumber:busNumber,totalSeats:totalSeats,availableSeats:availableSeats
})

res.send("its working")
} catch (error) {
    console.log(error)
}
}

module.exports = {create_Bus}