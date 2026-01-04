const socket = new WebSocket("ws://localhost:8080")

socket.onopen = () => {
    console.log("connected to the server")

    socket.send("hello server")
}

socket.onmessage = (event) => {
    console.log("message from server", event.data)
}

socket.onclose = () => {
    console.log("connection closed")
}

socket.onerror = (error) => {
    console.log("WebSockets error", error)
}