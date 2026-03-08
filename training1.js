const title= document.getElementById('text');
console.log(title)
title.style.color="red"


const list=document.getElementsByClassName('listz')
console.log(list)
for(i=0;i<list.length;i+=1){
  list[i].style.color="green"
}

const tag=document.getElementsByTagName('li')
console.log(tag)

const query=document.querySelector('div')
console.log(query)


const all=document.querySelectorAll('div')
console.log(all)



const ul=document.querySelector('ul')
const li=document.createElement('li')

ul.append(li)
li.innerText="Movie"


li.setAttribute('id','text')
console.log(li.getAttribute('id'))

li.classList.add('listz')
console.log(li.classList.contains('listz'))

li.remove()




