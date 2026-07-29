// Aguarda o carregamento do documento
document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const blogPosts = document.querySelectorAll('.post-card');

    // Função para filtrar os posts do blog
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove a classe "active" de todos os botões
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Adiciona a classe "active" no botão clicado
            button.classList.add('active');

            const category = button.getAttribute('data-category');

            // Exibe ou oculta os posts dependendo da categoria selecionada
            blogPosts.forEach(post => {
                const postCategory = post.getAttribute('data-category');

                if (category === 'all' || postCategory === category) {
                    post.style.display = 'block';
                } else {
                    post.style.display = 'none';
                }
            });
        });
    });
});