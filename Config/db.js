const mongoose = require('mongoose');

//console.log(process.env.MONGODB_URI) mongodb+srv://adminUser:Gifta2003Mongo@bookmytrip.5c3gig6.mongodb.net/?appName=BookMyTrip

mongoose
.connect(process.env.MONGODB_URI)
.then(()=>console.log("db connected....."))
    .catch((err)=>console.log("error",err))
