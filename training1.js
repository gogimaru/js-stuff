

var i=0
myarray=[]
while (i<3){
i+=1
myarray.push(i)
}

console.log(myarray)

for(var w=0;w<5;w++){
  myarray.push(w)
}
console.log(myarray)

miarray=[]
for(var o=1;o<20;o+=2){
  miarray.push(o)
}
console.log(miarray)


const sum=(...args)=>{
  return args.reduce((a,b)=>a+b,0)
}
console.log(sum(1,2,3,4,5,6))



