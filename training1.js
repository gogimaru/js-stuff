var myArray=[[1,2,3],[4,5,6],[7,8,9]]

myArray.pop()//can only pop the last one
myArray.shift()//pop the first one
myArray.unshift([0,0,0])
myArray[0][2]=6.2
myArray.push([3,4]);

console.log(myArray)

function a(){
   hi=5
  console.log(hi)
}
a();
console.log(hi)

function queue(stuff,item){
stuff.push(item);
stuff.shift();
return stuff
}

things=[1,2,3,4,5];

console.log("Before: "  + JSON.stringify(things))
console.log("Before: " + JSON.stringify(queue(things, 6)));
console.log("After: " + JSON.stringify(queue(things, 6)));

something={"pal":"one",hai:"two","five":"three"}

console.log(something.hai);
console.log(something["hai"])
console.log(something.five)
console.log(something["five"])
something.og="woof"
something["gay"]="meow"
delete something.pal
console.log(something)
