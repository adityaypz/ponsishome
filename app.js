// ==========================================================================
// PONS IS HOME - Application Logic & Interactivity
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {

  // Contract Address Constant ($HOME Token on Robinhood Chain via Pons Launchpad)
  const CONTRACT_ADDRESS = '0x50c40e5CDA3744729f80EB601Bc74B8896AD65E5';

  // UI Elements
  const btnCopy1 = document.getElementById('btn-copy-ca');
  const btnCopy2 = document.getElementById('btn-copy-ca-2');
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-message');
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const faqItems = document.querySelectorAll('.faq-item');

  // Copy Contract Address Function
  async function copyToClipboard(text, customMessage = '$HOME CA copied to clipboard!') {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        textArea.remove();
      }
      showToast(customMessage);
    } catch (err) {
      console.error('Failed to copy CA: ', err);
      showToast('⚠️ Manual copy: ' + text.slice(0, 10) + '...');
    }
  }

  // Toast Notification System
  let toastTimeout;
  function showToast(message) {
    if (toastMsg) toastMsg.textContent = message;
    if (toast) {
      toast.classList.add('show');
      clearTimeout(toastTimeout);
      toastTimeout = setTimeout(() => {
        toast.classList.remove('show');
      }, 3000);
    }
  }

  // Event Listeners for Copy Buttons
  if (btnCopy1) {
    btnCopy1.addEventListener('click', () => {
      copyToClipboard(CONTRACT_ADDRESS, '✨ $HOME CA copied to clipboard!');
      btnCopy1.classList.add('copied');
      setTimeout(() => btnCopy1.classList.remove('copied'), 1500);
    });
  }

  if (btnCopy2) {
    btnCopy2.addEventListener('click', () => {
      copyToClipboard(CONTRACT_ADDRESS, '✨ $HOME CA copied!');
    });
  }

  // Mobile Hamburger Toggle
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      hamburger.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
      });
    });
  }

  // FAQ Accordion Handler
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    if (questionBtn) {
      questionBtn.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        faqItems.forEach(other => other.classList.remove('open'));
        if (!isOpen) {
          item.classList.add('open');
        }
      });
    }
  });

  // Dynamic Scroll Header Glass Effect
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (navbar) {
      if (window.scrollY > 50) {
        navbar.style.background = 'rgba(7, 14, 9, 0.9)';
        navbar.style.padding = '12px 0';
        navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.5)';
      } else {
        navbar.style.background = 'rgba(11, 23, 14, 0.7)';
        navbar.style.padding = '16px 0';
        navbar.style.boxShadow = 'none';
      }
    }
  });

  // Interactive Orbit Coins Mouseover Effects
  const orbitCoins = document.querySelectorAll('.orbit-coin');
  orbitCoins.forEach(coin => {
    coin.addEventListener('mouseenter', () => {
      coin.style.transform = 'scale(1.2) translateY(-5px)';
      coin.style.borderColor = '#ffffff';
      coin.style.zIndex = '10';
    });
    coin.addEventListener('mouseleave', () => {
      coin.style.transform = '';
      coin.style.borderColor = 'var(--gold-accent)';
      coin.style.zIndex = '1';
    });
  });

  console.log('🏡 $HOME Token website initialized on Pons Launchpad!');
});
