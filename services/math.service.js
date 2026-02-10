const buildFibonacciSequence=(count)=>{
let seq=[0,1]
for(let i=2;i<count;i++){
seq.push(seq[i-1]+seq[i-2])
}
return seq.slice(0,count)
}

const filterPrimeNumbers=(list)=>{
const isPrime=n=>{
if(n<2) return false
for(let i=2;i*i<=n;i++) if(n%i===0) return false
return true
}
return list.filter(isPrime)
}

const computeGCD=(a,b)=>b===0?a:computeGCD(b,a%b)

const computeHCF=(numbers)=>{
return numbers.reduce((a,b)=>computeGCD(a,b))
}

const computeLCM=(numbers)=>{
const lcmPair=(a,b)=>a*b/computeGCD(a,b)
return numbers.reduce((a,b)=>lcmPair(a,b))
}

module.exports={
buildFibonacciSequence,
filterPrimeNumbers,
computeHCF,
computeLCM
}
