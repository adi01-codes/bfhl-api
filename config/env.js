const dotenv=require("dotenv")

const loadEnv=()=>{
dotenv.config()
if(!process.env.OFFICIAL_EMAIL){
throw new Error("Email not configured")
}
}

module.exports={loadEnv}
