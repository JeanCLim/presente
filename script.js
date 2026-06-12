document.addEventListener("DOMContentLoaded", () => {
    const openBtn = document.getElementById('open-btn');
    const introScreen = document.getElementById('intro-screen');
    const cardScreen = document.getElementById('card-screen');
    const floatingContainer = document.getElementById('floating-elements-container');

    // Mapeamento de emojis para flutuar (Rosas e Corações Neon)
    const elementsToFloat = ['🌹', '💖', '✨', '🌹'];

    function createFloatingElement() {
        const el = document.createElement('div');
        el.classList.add('floating-element');
        
        // Seleciona um emoji aleatório
        el.innerText = elementsToFloat[Math.floor(Math.random() * elementsToFloat.length)];
        
        // Posição horizontal aleatória
        el.style.left = Math.random() * 100 + 'vw';
        
        // Tamanho aleatório para dar profundidade
        el.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
        
        // Duração da animação aleatória (entre 6s e 11s)
        const duration = Math.random() * 5 + 6;
        el.style.animationDuration = duration + 's';
        
        // Adiciona ao container
        floatingContainer.appendChild(el);

        // Remove após a animação para não pesar o DOM
        setTimeout(() => {
            el.remove();
        }, duration * 1000);
    }

    // Gerar elementos flutuantes periodicamente
    setInterval(createFloatingElement, 800);

    // Lógica do Clique
    if(openBtn) {
        openBtn.addEventListener('click', () => {
            // 1. Trigger envelope open animation
            openBtn.classList.add('open');

            // 2. Wait for envelope flap to open slightly, then transition screens
            setTimeout(() => {
                // Fade out intro
                introScreen.classList.remove('active');
                
                // Allow time for intro to fade out, then fade in card
                setTimeout(() => {
                    introScreen.style.display = 'none'; // remove from layout
                    
                    cardScreen.style.display = 'flex'; // ensure it's in layout
                    
                    // small delay to allow display block to apply before adding class for animation
                    setTimeout(() => {
                        cardScreen.classList.add('active');
                    }, 50);

                }, 1000); // Wait for intro to fade

            }, 600); // Time for the flap to start opening
        });
    }
});
