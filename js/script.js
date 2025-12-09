// ===== Dados das Notícias =====
const noticiasData = [
    {
        id: 1,
        image: "https://images.unsplash.com/photo-1560577309-2614b27cef85?w=400&q=80",
        date: "14/03/2023",
        category: "LANÇAMENTOS",
        title: "EFEITO GLAZED DONUT SKIN – CUIDADOS COM A PELE E ESTÍMULO AO ASPECTO NATURAL ESTÃO ENTRE AS TENDÊNCIAS DE MAKE DO MOMENTO"
    },
    {
        id: 2,
        image: "https://images.unsplash.com/photo-1503236823255-94609f598e71?w=400&q=80",
        date: "27/02/2023",
        category: "LANÇAMENTOS",
        title: "MAKE PARA REDES SOCIAIS: SAIBA COMO FAZER UM ACABAMENTO DE PELE IMPECÁVEL E ARRASAR NO VISUAL!"
    },
    {
        id: 3,
        image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=400&q=80",
        date: "30/01/2023",
        category: "LANÇAMENTOS",
        title: "MAKE DE VERÃO 2023: CHEGOU A HORA DE ABUSAR AINDA MAIS DOS METÁLICOS!"
    },
    {
        id: 4,
        image: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=400&q=80",
        date: "15/12/2022",
        category: "LANÇAMENTOS",
        title: "BIJOUX DE PELE MAKIE – SAIBA COMO UTILIZAR O ACESSÓRIO E BRILHAR NO CARNAVAL"
    },
    {
        id: 5,
        image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&q=80",
        date: "28/11/2022",
        category: "PELE",
        title: "FIXING POWDER: O TOQUE PERFEITO PARA FINALIZAR A SUA MAKE COM EFEITO MATTE E DE LONGA DURAÇÃO"
    },
    {
        id: 6,
        image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&q=80",
        date: "10/10/2022",
        category: "SKINCARE",
        title: "BASE SERUM INTENSIVO – SAIBA COMO FICAR EM DIA COM O SKINCARE COM A GARANTIA DE UMA COBERTURA IMPECÁVEL"
    },
    {
        id: 7,
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&q=80",
        date: "25/09/2022",
        category: "OLHOS",
        title: "SOMBRAS METÁLICAS: COMO APLICAR E COMBINAR PARA UM OLHAR DESLUMBRANTE"
    },
    {
        id: 8,
        image: "https://images.unsplash.com/photo-1583241800698-e8ab01830a07?w=400&q=80",
        date: "12/08/2022",
        category: "LÁBIOS",
        title: "BATOM LÍQUIDO MATTE: DICAS PARA UMA APLICAÇÃO PERFEITA E DURADOURA"
    },
    {
        id: 9,
        image: "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=400&q=80",
        date: "05/07/2022",
        category: "PELE",
        title: "COMO PREPARAR A PELE ANTES DA MAQUIAGEM: PASSO A PASSO COMPLETO"
    },
    {
        id: 10,
        image: "https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=400&q=80",
        date: "20/06/2022",
        category: "TENDÊNCIAS",
        title: "TENDÊNCIAS DE MAQUIAGEM PARA O INVERNO: TONS SÓBRIOS E ELEGANTES"
    },
    {
        id: 11,
        image: "https://images.unsplash.com/photo-1522338140262-f46f5913618a?w=400&q=80",
        date: "08/05/2022",
        category: "TÉCNICAS",
        title: "CONTORNO E ILUMINAÇÃO: TÉCNICAS PROFISSIONAIS PARA USO DIÁRIO"
    },
    {
        id: 12,
        image: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=400&q=80",
        date: "15/04/2022",
        category: "SOBRANCELHAS",
        title: "SOBRANCELHAS PERFEITAS: PRODUTOS E TÉCNICAS PARA CADA TIPO DE PELO"
    }
];

// Variáveis globais
let noticiasExibidas = 0;
const noticiasPorPagina = 6;
const noticiasAdicionais = 3;

// ===== Inicialização =====
document.addEventListener('DOMContentLoaded', () => {
    initHeroSlider();
    initMaisLidosSlider();
    initNoticias();
    initMobileMenu();
    initBackToTop();
    initNewsletterForm();
});

// ===== Hero Slider =====
function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slider .slide');
    const dots = document.querySelectorAll('.slider-dots .dot');
    let currentSlide = 0;
    let slideInterval;

    function goToSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            dots[i].classList.remove('active');
        });

        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }

    function nextSlide() {
        const next = (currentSlide + 1) % slides.length;
        goToSlide(next);
    }

    function startAutoSlide() {
        slideInterval = setInterval(nextSlide, 5000);
    }

    function stopAutoSlide() {
        clearInterval(slideInterval);
    }

    // Event listeners para os dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            stopAutoSlide();
            goToSlide(index);
            startAutoSlide();
        });
    });

    // Iniciar auto slide
    startAutoSlide();
}

// ===== Mais Lidos Slider =====
function initMaisLidosSlider() {
    const track = document.querySelector('.slider-track');
    const prevBtn = document.querySelector('.mais-lidos-slider .prev');
    const nextBtn = document.querySelector('.mais-lidos-slider .next');
    const cards = document.querySelectorAll('.slider-track .news-card');

    if (!track || cards.length === 0) return;

    let currentIndex = 0;
    const cardWidth = 380; // largura do card + gap
    const visibleCards = Math.floor(track.parentElement.offsetWidth / cardWidth);
    const maxIndex = Math.max(0, cards.length - visibleCards);

    function updateSlider() {
        track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;

        // Atualizar estado dos botões
        prevBtn.style.opacity = currentIndex === 0 ? '0.5' : '1';
        nextBtn.style.opacity = currentIndex >= maxIndex ? '0.5' : '1';
    }

    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateSlider();
        }
    });

    nextBtn.addEventListener('click', () => {
        if (currentIndex < maxIndex) {
            currentIndex++;
            updateSlider();
        }
    });

    // Touch/Swipe support
    let startX = 0;
    let isDragging = false;

    track.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        isDragging = true;
    });

    track.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        const diff = startX - e.touches[0].clientX;
        if (Math.abs(diff) > 50) {
            if (diff > 0 && currentIndex < maxIndex) {
                currentIndex++;
            } else if (diff < 0 && currentIndex > 0) {
                currentIndex--;
            }
            updateSlider();
            isDragging = false;
        }
    });

    track.addEventListener('touchend', () => {
        isDragging = false;
    });

    // Atualização inicial
    updateSlider();

    // Recalcular ao redimensionar
    window.addEventListener('resize', () => {
        const newVisibleCards = Math.floor(track.parentElement.offsetWidth / cardWidth);
        const newMaxIndex = Math.max(0, cards.length - newVisibleCards);
        if (currentIndex > newMaxIndex) {
            currentIndex = newMaxIndex;
        }
        updateSlider();
    });
}

// ===== Notícias Grid =====
function initNoticias() {
    const grid = document.getElementById('noticias-grid');
    const btnVerMais = document.getElementById('btn-ver-mais');

    function renderNoticias(start, count) {
        const end = Math.min(start + count, noticiasData.length);

        for (let i = start; i < end; i++) {
            const noticia = noticiasData[i];
            const card = createNoticiaCard(noticia);
            grid.appendChild(card);

            // Animação de entrada
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, (i - start) * 100);
        }

        noticiasExibidas = end;

        // Esconder botão se não houver mais notícias
        if (noticiasExibidas >= noticiasData.length) {
            btnVerMais.style.display = 'none';
        }
    }

    function createNoticiaCard(noticia) {
        const article = document.createElement('article');
        article.className = 'noticia-card';
        article.style.opacity = '0';
        article.style.transform = 'translateY(20px)';
        article.style.transition = 'opacity 0.5s ease, transform 0.5s ease, box-shadow 0.3s ease';

        article.innerHTML = `
            <div class="noticia-image">
                <img src="${noticia.image}" alt="${noticia.title}">
                <span class="noticia-date">${noticia.date}</span>
            </div>
            <div class="noticia-content">
                <span class="category">${noticia.category}</span>
                <h3>${noticia.title}</h3>
                <a href="#" class="btn-ver-post">VER O POST</a>
            </div>
        `;

        return article;
    }

    // Carregar notícias iniciais
    renderNoticias(0, noticiasPorPagina);

    // Event listener para "Ver Mais"
    btnVerMais.addEventListener('click', () => {
        renderNoticias(noticiasExibidas, noticiasAdicionais);
    });
}

// ===== Mobile Menu =====
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Fechar menu ao clicar em um link
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Fechar menu ao clicar fora
    document.addEventListener('click', (e) => {
        if (!menuToggle.contains(e.target) && !navMenu.contains(e.target)) {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// ===== Back to Top =====
function initBackToTop() {
    const backToTop = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===== Newsletter Form =====
function initNewsletterForm() {
    const form = document.getElementById('newsletter-form');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const nome = form.querySelector('input[type="text"]').value;
        const email = form.querySelector('input[type="email"]').value;

        if (nome && email) {
            // Simular envio
            const btn = form.querySelector('.btn-inscrever');
            const originalText = btn.textContent;

            btn.textContent = 'ENVIANDO...';
            btn.disabled = true;

            setTimeout(() => {
                alert(`Obrigado, ${nome}! Você foi inscrito com sucesso.`);
                form.reset();
                btn.textContent = originalText;
                btn.disabled = false;
            }, 1500);
        }
    });
}

// ===== Smooth Scroll para links internos =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = target.offsetTop - headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Header scroll effect =====
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
    }
});
