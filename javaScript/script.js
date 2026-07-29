// Inicializar ícones do Lucide
        lucide.createIcons();

        // Atualizar ano do footer
        document.getElementById('year').textContent = new Date().getFullYear();

        // Animação de Scroll (Intersection Observer)
        const observerOptions = {
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal');
                }
            });
        }, observerOptions);

        document.querySelectorAll('section').forEach(section => {
            observer.observe(section);
        });
        //teste
        // Efeito Navbar no Scroll
        window.addEventListener('scroll', () => {
            const nav = document.querySelector('nav');
            if (window.scrollY > 50) {
                nav.style.padding = '0.5rem 0';
                nav.style.boxShadow = '0 10px 30px rgba(0,0,0,0.05)';
            } else {
                nav.style.padding = '1rem 0';
                nav.style.boxShadow = 'none';
            }
        });