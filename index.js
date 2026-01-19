const { Server } = require("socket.io");
const http = require("http");
const server = http.createServer();
const io = new Server(server, { cors: { origin: "*" } });

const players = new Map();

io.on("connection", (socket) => {
    // Suporte para o seu Client Java (Texto Puro)
    socket.on("message", (data) => {
        if (data.startsWith("join_client:")) {
            const parts = data.split(":");
            const name = parts[1];
            const uuid = parts[2];
            
            players.set(socket.id, uuid);
            // Avisa todo mundo para adicionar esse UUID
            io.emit("message", "ADD:" + uuid);
        }
    });

    socket.on("disconnect", () => {
        const uuid = players.get(socket.id);
        if (uuid) {
            io.emit("message", "REMOVE:" + uuid);
            players.delete(socket.id);
        }
    });
});

server.listen(process.env.PORT || 3000);
