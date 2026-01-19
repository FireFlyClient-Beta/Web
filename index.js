const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: { origin: "*" } // Permite que seu client conecte de qualquer lugar
});

// Aqui ficam armazenados apenas os players que estão ONLINE agora
// Chave: ID do Socket | Valor: { nick, icone }
const playersOnline = new Map();

io.on('connection', (socket) => {
    
    // 1. O Client envia isso automaticamente ao abrir o jogo
    socket.on('join_client', (data) => {
        // data.nick vem do sistema do jogo automaticamente
        const playerInfo = {
            nick: data.nick,
            // Aqui você define o ícone padrão para TODOS que usarem seu client
            icone: "⚡" 
        };

        // Adiciona na lista de online
        playersOnline.set(socket.id, playerInfo);

        // Envia a lista atualizada para TODO MUNDO
        // Assim todos veem quem é usuário do client
        io.emit('update_players', Array.from(playersOnline.values()));
        console.log(`[+] ${data.nick} entrou usando o Client.`);
    });

    // 2. Quando o player fecha o jogo ou o client
    socket.on('disconnect', () => {
        const player = playersOnline.get(socket.id);
        if (player) {
            playersOnline.delete(socket.id);
            // Atualiza a lista para os outros players removerem o ícone
            io.emit('update_players', Array.from(playersOnline.values()));
            console.log(`[-] ${player.nick} saiu.`);
        }
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});