music={
  "2548":{
  "album":"1999",
  "tracks":["song1","song2"]
},
  "2549":{
    "album":"1990",
    "tracks":["song3","song4"]
  }
}

function updateMusic(id,prop,value){
  if (value===""){
    delete music[id][prop]
  }else if (prop==="tracks"){
    music[id][prop]=music[id][prop] || []
    music[id][prop].push(value)
  }else{
    music[id][prop]=value
  }
  return music
}

console.log(updateMusic("2549","tracks","song5"));