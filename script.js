// Aguarda o documento HTML ser completamente carregado antes de executar o script
document.addEventListener('DOMContentLoaded', () => {

    // ---- LÓGICA PARA ANIMAÇÃO DE SCROLL (FADE-IN) ----

    // Seleciona todos os elementos que devem ter a animação
    const elementsToFadeIn = document.querySelectorAll('.fade-in');

    // Configurações para o Intersection Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    // Cria um novo Observer
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Adiciona a classe '.is-visible' para ativar a animação
                entry.target.classList.add('is-visible');
                // Para de observar o elemento após a animação
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Aplica o observer a cada elemento
    elementsToFadeIn.forEach(element => {
        observer.observe(element);
    });

    // ---- LÓGICA PARA O FORMULÁRIO DE CONTATO ----

    // Seleciona o formulário
    const contactForm = document.querySelector('.contact-form');
    
    // Adiciona um evento ao enviar o formulário
    contactForm.addEventListener('submit', (event) => {
        // Previne o recarregamento da página
        event.preventDefault();

        // Simulação de envio
        alert('Orçamento solicitado! Nossa equipe entrará em contato em breve com mais detalhes.');

        // Limpa os campos do formulário
        contactForm.reset();
    });

});
