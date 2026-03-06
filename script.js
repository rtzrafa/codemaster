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
    