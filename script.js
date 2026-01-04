const socket = new WebSocket("ws://localhost:8080")
const messageList =  document.querySelector("#messages")
const button = document.querySelector("button")
const input = document.querySelector("input")

socket.onopen = () => {
    console.log("connected to the server")
}

socket.onmessage = (event) => {
    const li = document.createElement("li")
    li.innerText = event.data
    messageList.appendChild(li)
}

button.addEventListener("click", () => {
    socket.send(input.value)
    input.value = ''
})