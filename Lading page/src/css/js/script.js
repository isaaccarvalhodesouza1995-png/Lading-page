const mobileBtn = document.querySelector('.btn-mobile');
const navLinks = document.getElementById('nave-link'); // <-- ID CORRETO: 'nave-link'
const icon = document.querySelector('.btn-mobile i');

mobileBtn.addEventListener('click', () => {
    navLinks.classList.toggle('show');
    icon.classList.toggle('fa-times');
    icon.classList.toggle('fa-bars');
});

// 1. Aspas do 'scroll' corrigidas
window.addEventListener('scroll', () => { 
    const header = document.getElementById('header');

    // 2. Propriedade 'scrollY' corrigida
    // 3. Valor de rgba corrigido (0.1)
    if(window.scrollY > 0){ 
        header.style.boxShadow = '0 4px 10px rgba(0, 0, 0, 0.1)';
    } else{
        header.style.boxShadow = 'none';
    }
});








