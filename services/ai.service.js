const axios=require("axios")

const fetchSingleWordAnswer=async(question)=>{
const response=await axios.post(
`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.GEMINI_KEY}`,
{contents:[{parts:[{text:question}]}]}
)
const raw=response.data.candidates[0].content.parts[0].text
return raw.trim().split(/\s+/)[0]
}

module.exports={fetchSingleWordAnswer}
