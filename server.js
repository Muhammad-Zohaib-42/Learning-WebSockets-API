import { WebSocketServer } from 'ws'

const wss = new WebSocketServer({port: 8080})

console.log("web sockets server running on port 8080")

wss.on("connection", (socket) => {
    console.log("A client connected")

    socket.on("message", (data) => {
        console.log("Received from client:", data.toString())

        wss.clients.forEach(client => {
            if (client.readyState === 1) {
                client.send(data.toString())
            }
        })
    })

    socket.on("close", () => {
        console.log("client disconnected")
    })
})