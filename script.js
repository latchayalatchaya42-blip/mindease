// TIMER

let time = 1500
let interval

function startTimer(){

clearInterval(interval)

interval = setInterval(()=>{

let min = Math.floor(time/60)
let sec = time%60

document.getElementById("timer").innerText =
`${min}:${sec<10?"0":""}${sec}`

time--

},1000)

}

function resetTimer(){
clearInterval(interval)
time=1500
document.getElementById("timer").innerText="25:00"
}

// TASK

function addTask(){

let input = document.getElementById("taskInput")
let li = document.createElement("li")

li.innerHTML = `
${input.value}
<button onclick="this.parentElement.style.textDecoration='line-through'">
Complete
</button>
`

document.getElementById("taskList").appendChild(li)

input.value=""
}