let board=[]
let size=4

const boardDiv=document.getElementById("board")
const level=document.getElementById("level")

document.getElementById("startBtn").onclick=startGame
document.getElementById("shuffleBtn").onclick=shuffle

function startGame(){

size=parseInt(level.value)

board=[]

for(let i=1;i<size*size;i++){
board.push(i)
}

board.push("")

renderBoard()

}

function renderBoard(){

boardDiv.style.gridTemplateColumns=`repeat(${size},1fr)`

boardDiv.innerHTML=""

board.forEach((num,index)=>{

let tile=document.createElement("div")

tile.className="tile"

if(num===""){

tile.classList.add("empty")

}else{

tile.innerText=num

tile.onclick=function(){
moveTile(index)
}

}

boardDiv.appendChild(tile)

})

}

function moveTile(index){

let emptyIndex=board.indexOf("")

let row=Math.floor(index/size)
let col=index%size

let emptyRow=Math.floor(emptyIndex/size)
let emptyCol=emptyIndex%size

let neighbor=

(row===emptyRow && Math.abs(col-emptyCol)===1) ||
(col===emptyCol && Math.abs(row-emptyRow)===1)

if(neighbor){

let temp=board[index]
board[index]=board[emptyIndex]
board[emptyIndex]=temp

renderBoard()

checkWin()

}

}

function shuffle(){

if(board.length===0){
startGame()
}

for(let i=board.length-1;i>0;i--){

let j=Math.floor(Math.random()*(i+1))

let temp=board[i]
board[i]=board[j]
board[j]=temp

}

renderBoard()

}

function checkWin(){

for(let i=0;i<board.length-1;i++){

if(board[i]!==i+1){
return
}

}

if(board[board.length-1]===""){
alert("Success! You Win!")
}

}

startGame()