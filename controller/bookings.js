const bookings = require("../models/bookings")
const buses  =require("../models/buses")
const users  =require("../models/users")
add_booking = async(req,res)=>{
    try {
    const{userId,busId,seatNumber} = req.body
    const booking = await bookings.create({
    busId:busId,seatNumber:seatNumber, userId:userId})
    res.send("its working")
    } catch (error) {
        console.log(error)
    } 
}

get_booking_user = async(req,res)=>{
    try { userId = req.params.id


        const getting  = await bookings.findAll(
            {where:{
                userId:userId
            },
        include:[{
           model: buses,
           attributes:["busNumber"]  }
        ]}
        )
        res.json(getting)
    } catch (error) {
        console.log(error)
    }
}
get_bus_bookings = async (req, res) => {
    try {
      const busId = req.params.id;
  
      const bookingsData = await bookings.findAll({
        where: { busId },
        include: [
          {
            model: users, // your User model
            attributes: ['name', 'email'], // include user details
          },
        ],
        attributes: ['id', 'seatNumber'],
      });
  
      res.json(bookingsData);
    } catch (error) {
      console.log(error);
      res.status(500).json({ error: "Failed to fetch bus bookings" });
    }
  };

module.exports = {add_booking,get_booking_user,get_bus_bookings}