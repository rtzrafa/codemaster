// ================ CONTROLE DO MENU MOBILE ==================
const MENUIcon = document.querySelector('#menu-icon');
const navlist = document.querySelector('.navlist');

MENUIcon.addEventListener('click',() => {
    MENUIcon.classList.toggle('bx-x');
    navlist.classList.toggle('open');

    // Bloquear scroll quando menu aberto
    document.body.style.overflow = navlist.classList.contains('open') ? 'hidden' : 'auto';
    })

    // Fechar menu ao clicar em links
    document.querySelectorAll('.navlist a').forEach(link => {
        link.addEventListener('click', () => {
            MENUIcon.classList.remove('bx-x');
            navlist.classList.remove('open');
            document.body.style.overflow = 'auto';
        });
    });

    // Fechar menu ao rolar 
    window.addEventListener('scroll', () => {
        if (navlist.classList.contains('open')) {[]
            MENUIcon.classList.remove('bx-x');
            navlist.classList.remove('open');
            document.body.style.overflow = 'auto';
        }
    });
    // ======================= NAVEGAÇÃO ATIVA =========================
    // Seleciona todos os links de navegação 
    const navlinks = document.querySelectorAll('.navlist a');
     
    // Função para adicionar a classe "active" ao link clicado
    function activelink () {
        navlinks.forEach(item => iten.classList.remove('active')); // Remove a classe "active"
        this.classList.add('active'); // Adiciona a classe "active" ao link clicado 
    }

    // Adiciona um evento de clique a cada link de navegação 
    navlinks.forEach(item => item.addEventListener('click', activelink));

    // ================= ALTERNAR MODO CLARO/ESCURO ================= 
    // Função para alternar entre os temas claro e escuro
    function toggleMode() {
        const html = document.documentElement;
        html.classList.toggle('ligth'); // Alterna a classe "ligth" no elemento HTML

        // Salva o tema escolhido no localStrorage 
        const mode = html.classList.contains('ligth') ? 'ligth' : 'dark';
        localStorage.setItem ('them', mode);

        // Atualiza a cor do texto do titulo
        updateTextColor();
    } 

    // Carrega o tema salvo no localStrorage ao carregar a página
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        document.documentElement.classList.toggle('litgh', savedTheme === 'ligth');
    }

    
    

