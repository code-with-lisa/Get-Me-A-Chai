// "use server"

// import Razorpay from "razorpay"
// import Payment from "@/models/Payment"
// import connectDb from "@/db/connectDb"
// import User from "@/models/User"


// export const initiate = async (amount, to_username, paymentform) => {
//     await connectDb()
//     // fetch the secret of the user who is getting the payment 
//     let user = await User.findOne({username: to_username})
//     const secret = user.razorpaysecret

//     var instance = new Razorpay({ key_id: user.razorpayid, key_secret: secret })



//     let options = {
//         amount: Number.parseInt(amount),
//         currency: "INR",
//     }

//     let x = await instance.orders.create(options)

//     // create a payment object which shows a pending payment in the database
//     await Payment.create({ oid: x.id, amount: amount/100, to_user: to_username, name: paymentform.name, message: paymentform.message })

//     return x

// }


// export const fetchuser = async (username) => {
//     await connectDb()
//     let u = await User.findOne({ username: username })
//     let user = u.toObject({ flattenObjectIds: true })
//     return user
// }

// export const fetchpayments = async (username) => {
//     await connectDb()
//     // find all payments sorted by decreasing order of amount and flatten object ids
//     let p = await Payment.find({ to_user: username, done:true }).sort({ amount: -1 }).limit(10).lean()
//     return p
// }

// export const updateProfile = async (data, oldusername) => {
//     await connectDb()
//     let ndata = Object.fromEntries(data)

//     // If the username is being updated, check if username is available
//     if (oldusername !== ndata.username) {
//         let u = await User.findOne({ username: ndata.username })
//         if (u) {
//             return { error: "Username already exists" }
//         }   
//         await User.updateOne({email: ndata.email}, ndata)
//         // Now update all the usernames in the Payments table 
//         await Payment.updateMany({to_user: oldusername}, {to_user: ndata.username})
        
//     }
//     else{

        
//         await User.updateOne({email: ndata.email}, ndata)
//     }


// }

// "use server"

// import Razorpay from "razorpay"
// import Payment from "@/models/Payment"
// import connectDb from "@/db/connectDb"
// import User from "@/models/User"

// export const initiate = async (amount, to_username, paymentform) => {
//     await connectDb()
//     let user = await User.findOne({ username: to_username })
//     if (!user) throw new Error("User not found")

//     var instance = new Razorpay({ key_id: user.razorpayid, key_secret: user.razorpaysecret })

//     let options = {
//         amount: Number.parseInt(amount),
//         currency: "INR",
//     }

//     let x = await instance.orders.create(options)

//     await Payment.create({
//         oid: x.id,
//         amount: amount / 100,
//         to_user: to_username,
//         name: paymentform.name,
//         message: paymentform.message
//     })

//     return x
// }



// export const fetchpayments = async (username) => {
//     await connectDb()
//     let p = await Payment.find({ to_user: username, done: true })
//         .sort({ amount: -1 })
//         .limit(10)
//         .lean()
//     // Convert _id to string
//     return p.map(payment => ({
//         ...payment,
//         _id: payment._id.toString(),
//     }))
// }

// export const fetchuser = async (username) => {
//     await connectDb()
//     let u = await User.findOne({ username: username })
//     if (!u) return null
//     return u.toObject({ flattenObjectIds: true })
// }

// export const updateProfile = async (data, oldusername) => {
//     await connectDb()
//     let ndata = Object.fromEntries(data)

//     if (oldusername !== ndata.username) {
//         let existing = await User.findOne({ username: ndata.username })
//         if (existing) {
//             return { error: "Username already taken" }
//         }
//         await User.updateOne({ username: oldusername }, ndata)
//         await Payment.updateMany({ to_user: oldusername }, { to_user: ndata.username })
//     } else {
//         await User.updateOne({ username: oldusername }, ndata)
//     }
//     return { success: true }
// }

"use server"

import Razorpay from "razorpay"
import Payment from "@/models/Payment"
import connectDb from "@/db/connectDb"
import User from "@/models/User"

export const initiate = async (amount, to_username, paymentform) => {
    await connectDb()
    let user = await User.findOne({ username: to_username })
    
    if (!user) throw new Error("User not found")
    if (!user.razorpayid || !user.razorpaysecret) throw new Error("Razorpay keys missing")

    try {
        var instance = new Razorpay({ 
            key_id: user.razorpayid.trim(),
            key_secret: user.razorpaysecret.trim()
        })

        let options = {
            amount: Number.parseInt(amount),
            currency: "INR",
        }

        let x = await instance.orders.create(options)

        await Payment.create({
            oid: x.id,
            amount: amount / 100,
            to_user: to_username,
            name: paymentform.name,
            message: paymentform.message
        })

        return x

    } catch(err) {
        console.error("Razorpay error:", err)
        throw err
    }
}

export const fetchuser = async (username) => {
    await connectDb()
    let u = await User.findOne({ username: username })
    if (!u) return null
    return u.toObject({ flattenObjectIds: true })
}

export const fetchpayments = async (username) => {
    await connectDb()
    let p = await Payment.find({ to_user: username, done: true })
        .sort({ amount: -1 })
        .limit(10)
        .lean()
    return p.map(payment => ({
        ...payment,
        _id: payment._id.toString(),
    }))
}

export const updateProfile = async (data, oldusername) => {
    await connectDb()
    let ndata = Object.fromEntries(data)
    
    console.log("Saving data:", ndata)

    try {
        if (oldusername !== ndata.username) {
            let existing = await User.findOne({ username: ndata.username })
            if (existing) {
                return { error: "Username already taken" }
            }
            await User.updateOne(
                { username: oldusername }, 
                { $set: {
                    name: ndata.name,
                    email: ndata.email,
                    username: ndata.username,
                    profilepic: ndata.profilepic,
                    coverpic: ndata.coverpic,
                    razorpayid: ndata.razorpayid?.trim(),
                    razorpaysecret: ndata.razorpaysecret?.trim(),
                    updatedAt: new Date()
                }}
            )
            await Payment.updateMany({ to_user: oldusername }, { to_user: ndata.username })
        } else {
            await User.updateOne(
                { username: oldusername }, 
                { $set: {
                    name: ndata.name,
                    email: ndata.email,
                    profilepic: ndata.profilepic,
                    coverpic: ndata.coverpic,
                    razorpayid: ndata.razorpayid?.trim(),
                    razorpaysecret: ndata.razorpaysecret?.trim(),
                    updatedAt: new Date()
                }}
            )
        }
        return { success: true }

    } catch(err) {
        console.error("Update error:", err)
        return { error: err.message }
    }
}