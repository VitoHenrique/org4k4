/**
 * ORG 4K4 — Scripts Institucionais
 * Recursos: Acessibilidade, Menu Mobile, Cópia de CNPJ, Validação de Contato e Consentimento LGPD.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Cabeçalho e Menu Mobile
  const siteHeader = document.querySelector('.site-header');
  const mobileToggle = document.querySelector('.mobile-nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Efeito de sombra no header ao rolar
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      siteHeader?.classList.add('scrolled');
    } else {
      siteHeader?.classList.remove('scrolled');
    }
  });

  // Toggle do menu mobile com acessibilidade
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
      mobileToggle.setAttribute('aria-expanded', !isExpanded);
      navMenu.classList.toggle('active');
    });

    // Fechar ao clicar em um link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });

    // Fechar ao pressionar ESC
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileToggle.focus();
      }
    });

    // Fechar ao clicar fora
    document.addEventListener('click', (e) => {
      if (!siteHeader?.contains(e.target) && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // 2. Destacar link ativo durante a rolagem (Scrollspy com IntersectionObserver)
  const sections = document.querySelectorAll('section[id]');
  if ('IntersectionObserver' in window && sections.length > 0) {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const currentId = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            if (link.getAttribute('href') === `#${currentId}`) {
              link.classList.add('active');
            } else if (link.getAttribute('href')?.startsWith('#')) {
              link.classList.remove('active');
            }
          });
        }
      });
    }, observerOptions);

    sections.forEach(section => sectionObserver.observe(section));
  }

  // 3. Botão de Copiar CNPJ
  const copyCnpjBtn = document.getElementById('btnCopyCnpj');
  const cnpjTextElement = document.getElementById('cnpjValue');

  if (copyCnpjBtn && cnpjTextElement) {
    copyCnpjBtn.addEventListener('click', async () => {
      const cnpjToCopy = cnpjTextElement.textContent.trim();
      try {
        await navigator.clipboard.writeText(cnpjToCopy);
        const originalHtml = copyCnpjBtn.innerHTML;
        copyCnpjBtn.innerHTML = `
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          Copiado!
        `;
        copyCnpjBtn.style.color = 'var(--color-success)';

        setTimeout(() => {
          copyCnpjBtn.innerHTML = originalHtml;
          copyCnpjBtn.style.color = '';
        }, 2500);
      } catch (err) {
        console.warn('Falha ao copiar automaticamente via Clipboard API:', err);
      }
    });
  }

  // 4. Validação e Envio do Formulário de Contato Institucional
  const contactForm = document.getElementById('institutionalContactForm');
  const formFeedback = document.getElementById('formFeedback');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('contactName');
      const emailInput = document.getElementById('contactEmail');
      const phoneInput = document.getElementById('contactPhone');
      const messageInput = document.getElementById('contactMessage');
      const consentInput = document.getElementById('contactConsent');
      const submitBtn = contactForm.querySelector('button[type="submit"]');

      // Limpar estados anteriores
      formFeedback.style.display = 'none';
      formFeedback.className = 'form-feedback';
      formFeedback.innerHTML = '';

      // Validação básica
      if (!nameInput.value.trim()) {
        showFeedback('Por favor, informe seu nome completo.', 'error');
        nameInput.focus();
        return;
      }

      if (!emailInput.value.trim() || !validateEmail(emailInput.value.trim())) {
        showFeedback('Por favor, informe um endereço de e-mail válido.', 'error');
        emailInput.focus();
        return;
      }

      if (!messageInput.value.trim()) {
        showFeedback('Por favor, descreva sua mensagem ou solicitação.', 'error');
        messageInput.focus();
        return;
      }

      if (!consentInput.checked) {
        showFeedback('É necessário concordar com os termos da Política de Privacidade para enviar.', 'error');
        consentInput.focus();
        return;
      }

      // Estado de carregamento
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Enviando mensagem...';

      // Simulação de envio institucional seguro (ou conexão com webhook configurado)
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;

        // Feedback positivo
        showFeedback(
          'Mensagem enviada com sucesso! A equipe da ORG 4K4 entrará em contato em breve pelo e-mail informado.',
          'success'
        );

        // Resetar formulário
        contactForm.reset();
      }, 1000);
    });

    function showFeedback(message, type) {
      formFeedback.className = `form-feedback ${type}`;
      formFeedback.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          ${type === 'success' 
            ? '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline>' 
            : '<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line>'}
        </svg>
        <span>${message}</span>
      `;
      formFeedback.style.display = 'flex';
      formFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function validateEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
  }

  // 5. Banner de Cookies / LGPD
  const cookieBanner = document.getElementById('cookieBanner');
  const btnAcceptCookies = document.getElementById('btnAcceptCookies');
  const COOKIE_CONSENT_KEY = 'org4k4_cookie_consent_v1';

  if (cookieBanner && btnAcceptCookies) {
    const hasConsented = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!hasConsented) {
      setTimeout(() => {
        cookieBanner.classList.add('active');
      }, 800);
    }

    btnAcceptCookies.addEventListener('click', () => {
      localStorage.setItem(COOKIE_CONSENT_KEY, 'accepted_' + new Date().toISOString());
      cookieBanner.classList.remove('active');
    });
  }

  // 6. Atualização automática do ano no rodapé
  const yearElement = document.getElementById('currentYear');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear().toString();
  }
});
