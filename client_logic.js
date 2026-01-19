// Conecte ao endereço que o Render ou Glitch te der
const socket = io("https://seu-projeto-gratis.onrender.com");

// Função que roda assim que o jogo inicia
function aoIniciarJogo() {
    const meuNickDoJogo = ObterNickAutomaticoDoSistema(); // Pega o nome do player sem ele digitar

    socket.emit('join_client', {
        nick: meuNickDoJogo
    });
}

// O servidor enviou a lista de quem está usando o client?
socket.on('update_players', (listaDeUsuarios) => {
    // Essa lista contém todos os nomes de quem deve ter ícone
    // Exemplo: [{nick: "Player1", icone: "⚡"}, {nick: "Player2", icone: "⚡"}]
    
    // Chame a função de renderização do seu jogo aqui
    atualizarIconesNaTela(listaDeUsuarios);
});