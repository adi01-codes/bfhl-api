const express = require("express");
const router = express.Router();
const OpenAI = require("openai");

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

function isPrime(n){
  if(n<2) return false;
  for(let i=2;i*i<=n;i++) if(n%i===0) return false;
  return true;
}

function gcd(a,b){
  while(b!==0){
    let t=b;
    b=a%b;
    a=t;
  }
  return a;
}

function lcm(a,b){
  return Math.abs(a*b)/gcd(a,b);
}

router.post("/", async (req,res)=>{
  try{
    const body=req.body;
    const keys=Object.keys(body);

    if(keys.length!==1){
      return res.status(400).json({
        is_success:false,
        official_email:process.env.OFFICIAL_EMAIL,
        error:"Exactly one key is required"
      });
    }

    const key=keys[0];

    if(key==="fibonacci"){
      const n=body.fibonacci;
      if(typeof n!=="number"||n<0){
        return res.status(400).json({is_success:false,official_email:process.env.OFFICIAL_EMAIL});
      }
      let a=0,b=1,arr=[];
      for(let i=0;i<n;i++){
        arr.push(a);
        [a,b]=[b,a+b];
      }
      return res.json({is_success:true,official_email:process.env.OFFICIAL_EMAIL,data:arr});
    }

    if(key==="prime"){
      const arr=body.prime;
      if(!Array.isArray(arr)){
        return res.status(400).json({is_success:false,official_email:process.env.OFFICIAL_EMAIL});
      }
      const out=arr.filter(isPrime);
      return res.json({is_success:true,official_email:process.env.OFFICIAL_EMAIL,data:out});
    }

    if(key==="lcm"){
      const arr=body.lcm;
      if(!Array.isArray(arr) || arr.length===0){
        return res.status(400).json({is_success:false,official_email:process.env.OFFICIAL_EMAIL});
      }
      let ans=arr[0];
      for(let i=1;i<arr.length;i++) ans=lcm(ans,arr[i]);
      return res.json({is_success:true,official_email:process.env.OFFICIAL_EMAIL,data:ans});
    }

    if(key==="hcf"){
      const arr=body.hcf;
      if(!Array.isArray(arr) || arr.length===0){
        return res.status(400).json({is_success:false,official_email:process.env.OFFICIAL_EMAIL});
      }
      let ans=arr[0];
      for(let i=1;i<arr.length;i++) ans=gcd(ans,arr[i]);
      return res.json({is_success:true,official_email:process.env.OFFICIAL_EMAIL,data:ans});
    }

    if(key==="AI"){
      const prompt = body.AI;
      if(typeof prompt !== "string" || prompt.trim()===""){
        return res.status(400).json({is_success:false,official_email:process.env.OFFICIAL_EMAIL});
      }

      const response = await client.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 50
      });

      const text = response.choices[0].message.content.trim().split(" ")[0];

      return res.json({
        is_success:true,
        official_email:process.env.OFFICIAL_EMAIL,
        data:text
      });
    }

    return res.status(400).json({is_success:false,official_email:process.env.OFFICIAL_EMAIL});

  }catch(err){
    return res.status(500).json({
      is_success:false,
      official_email:process.env.OFFICIAL_EMAIL,
      error:err.message
    });
  }
});

module.exports = router;
