require("dotenv").config();
const express=require("express")
const {loadEnv}=require("./config/env")
const bfhlRoute=require("./routes/bfhl.route.js")
const healthRoute=require("./routes/health.route.js")

loadEnv()
const app=express()
app.use(express.json({limit:"1kb"}))
app.use("/bfhl",bfhlRoute)
app.use("/health",healthRoute)

app.use((err,req,res,next)=>{
res.status(500).json({
is_success:false,
official_email:process.env.OFFICIAL_EMAIL,
error:"Unexpected server failure"
})
})
app.listen(process.env.PORT||3000)
