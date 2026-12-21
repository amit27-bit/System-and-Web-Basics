let canvas= document.querySelector("canvas")
let pen= canvas.getContext("2d")
let arr=[[0,0]]
let cell=50

function shape(){
    pen.clearRect(0,0,1200,600)
    for(let i of arr){
        pen.fillStyle="blue"
        pen.fillRect(i[0],i[1],cell,cell)
    }
}

function update(){
    
    let headX= arr[arr.length-1][0]
    let headY= arr[arr.length-1][1]
    let newX= headX + cell
    let newY= headY
    arr.push([newX,newY])
    arr.shift()
    
}

setInterval(()=>{
    shape()
    update()
},500)