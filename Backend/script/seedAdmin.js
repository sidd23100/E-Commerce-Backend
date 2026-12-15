import dotenv from 'dotenv'
import mongoose from 'mongoose'
import { User } from '../Src/Model/user.model.js'
import bcrypt from 'bcrypt'

dotenv.config()

const seedAdmin = async () => {
    try{
        await mongoose.connect(process.env.MONGODB_URI)

        const adminEmail = process.env.ADMIN_EMAIL || 'admin123@gmail.com'
        const adminPassword = process.env.ADMIN_PASSWORD

        if(!adminPassword){
            console.log("Admin password required in env file...")
            return
        }

        const existedAdmin = await User.findOne({ email : adminEmail })

        if(existedAdmin){
            console.log(`admin already exist ${adminEmail}, skipping...`)
            return
        }

        const admin = await User.create({
            name : 'Admin',
            email : adminEmail,
            password : adminPassword,
            phone : '8977887766',
            role : 'Admin'
        })

        console.log('Admin account created successfully..', admin)

    }
    catch(e){
        console.log('Error Seed Admin User...', e.message)
    }
    finally{
        await mongoose.disconnect()
        console.log('db disconnected')
    }
}

seedAdmin()