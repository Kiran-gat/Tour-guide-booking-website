import mongoose from "mongoose";

const connetDB = async() => {

    try{
       await mongoose.connect('mongodb+srv://blgrkiru:MzI9FVeuTrO39QVJ@cluster0.194l7.mongodb.net/MyDB')
        console.log('conneted to Database.....')
    }catch(error){
        console.log(`${error}`)
    }
}

export default connetDB
