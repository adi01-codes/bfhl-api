const ensureSingleOperation=(payload)=>{
const keys=Object.keys(payload)
if(keys.length!==1){
throw new Error("Request must contain exactly one operation")
}
return keys[0]
}

module.exports={ensureSingleOperation}
