import mongoose from "mongoose"

const connectDatabase = async () => {
    try{
        await mongoose.connect(process.env.MONGODB_URI)
        console.log('db connect successful...')
    }   
    catch(err){
        console.log(`DB Connection Failed : ${err}`)
        throw err
    }
}

export { connectDatabase }