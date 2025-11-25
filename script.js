let carrinho = [];

document.querySelectorAll('.adicionar-carrinho').forEach(button => {
    button.addEventListener('click', () => {
        const card = button.closest('.produto-card');
        const nome = card.querySelector('h3').textContent;
        const precoTexto = card.querySelector('.preco').textContent;

        // Simplesmente para mostrar que está funcionando:
        alert(`${nome} adicionado ao carrinho!`);

        // Lógica mais avançada aqui:
        // carrinho.push({ nome, preco: parseFloat(precoTexto.replace('R$ ', '').replace(',', '.')) });
        // console.log(carrinho);
        // Atualizar o ícone do carrinho
    });
});

// Você também pode fazer o botão do carrinho abrir um modal (janela pop-up) com os itens.