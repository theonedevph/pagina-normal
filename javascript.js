// JavaScript for Advocacia Maciel website

document.addEventListener('DOMContentLoaded', function() {
    // Navigation functionality
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');

    function showSection(sectionId) {
        // Hide all sections
        sections.forEach(section => {
            section.classList.remove('active');
        });

        // Remove active class from all nav links
        navLinks.forEach(link => {
            link.classList.remove('active');
        });

        // Show the selected section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
        }

        // Add active class to clicked nav link
        const activeLink = document.querySelector(`[data-section="${sectionId}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }

    // Add click event listeners to nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('data-section');
            showSection(sectionId);

            // Update URL hash
            window.location.hash = sectionId;
        });
    });

    // Handle initial load and browser back/forward
    function handleHashChange() {
        const hash = window.location.hash.substring(1);
        if (hash && document.getElementById(hash)) {
            showSection(hash);
        } else {
            // Default to home
            showSection('home');
        }
    }

    // Check initial hash on page load
    handleHashChange();

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange);

    // Phone number masking
    function MascaraTelefone(tel) {
        if (tel.value.length == 0) {
            tel.value = '(' + tel.value;
        }
        if (tel.value.length == 3) {
            tel.value = tel.value + ') ';
        }
        if (tel.value.length == 9) {
            tel.value = tel.value + '-';
        }
    }

    // Phone validation
    function ValidaTelefone(tel) {
        const telefone = tel.value.replace(/\D/g, '');
        if (telefone.length !== 11) {
            alert('Telefone deve ter 11 dígitos');
            tel.focus();
            return false;
        }
        return true;
    }

    // Apply phone mask to telefone input
    const telefoneInput = document.getElementById('telefone');
    if (telefoneInput) {
        telefoneInput.addEventListener('keypress', function(e) {
            MascaraTelefone(this);
        });
        telefoneInput.addEventListener('blur', function(e) {
            ValidaTelefone(this);
        });
    }

    // Form submission
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Basic validation
            const nome = document.getElementById('nome').value.trim();
            const email = document.getElementById('email').value.trim();
            const telefone = document.getElementById('telefone').value.trim();
            const mensagem = document.getElementById('mensagem').value.trim();

            if (!nome || !email || !telefone || !mensagem) {
                alert('Por favor, preencha todos os campos.');
                return;
            }

            if (!ValidaTelefone({value: telefone})) {
                return;
            }

            // Here you would typically send the form data to a server
            alert('Formulário enviado com sucesso!');
            contactForm.reset();
        });
    }
});
