$(document).ready(function() {
    
    // 2 e 4) Capturando o envio do formulário
    $('#form-tarefa').on('submit', function(e) {
        e.preventDefault(); // Impede o recarregamento da página

        const nomeTarefa = $('#input-tarefa').val();
        
        // Criando o novo elemento li e adicionando à lista
        const novoItem = $('<li></li>').text(nomeTarefa);
        $('#lista-tarefas').append(novoItem);

        // Limpa o campo de entrada
        $('#input-tarefa').val('');
    });

    // 3 e 4) Evento de clique nos itens da lista
    // Usamos a delegação para que itens novos também funcionem
    $('#lista-tarefas').on('click', 'li', function() {
        $(this).toggleClass('concluido');
    });

});