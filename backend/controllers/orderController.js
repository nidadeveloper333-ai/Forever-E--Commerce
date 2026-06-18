import orderModel from '../models/orderModel.js'
import userModel from '../models/userModel.js'

// Placing orders using COD Method
const PlaceOrder = async (req,res) => {
    console.log("ORDER API HIT")
    console.log(req.body)


    try {
        
        const { userId, items, amount, address} = req.body;

        const orderData = {
            userId,
            items,
            amount,
            address,
            paymentMethod: "COD",
            payment:false,
            date: Date.now()
        }
         
        const newOrder = new orderModel(orderData)
        await newOrder.save()

        await userModel.findByIdAndUpdate(userId,{cartData:{}})

        res.json({ success:true,message:"Order Placed"})

    } catch (error) {
        console.log(error);
        res.json({success:false,message:error.message})
        
        
    }

}

// Placing orders using Stripe Method
const PlaceOrderStripe = async (req,res) => {
       
}

// Placing orders using Razorpay Method
const PlaceOrderRazorpay = async (req,res) => {
       
}

// All Oders data for Admin Panel 
const allOrders = async (req,res) => {
    
    try {

        const orders = await orderModel.find({})
        res.json({success:true,orders})
        
    } catch (error) {
        console.log(error);
        res.json({success:false,message:error.message})

        

        
    }
       
}

// User Oders data For Forntend
const userOrders = async (req,res) => {
    try {
        
        const {userId } = req.body

        const orders = await orderModel.find({ userId })
        res.json({success:true,orders})

    } catch (error) {
        console.log(error);
        res.json({success:false,message:error.message})

        
    }
       
}
// update orders status from Admin Panel
const updateStatus = async (req,res) => {
    try {
        
      const { orderId , status } = req.body

      await orderModel.findByIdAndUpdate(orderId, { status })
      res.json({success:true,message: 'Status Updated'})

    } catch (error) {
        console.log(error);
        res.json({success:false,message:error.message})
        
    }
    
}

export { PlaceOrder, PlaceOrderStripe, PlaceOrderRazorpay, allOrders, userOrders, updateStatus }