document.addEventListener('DOMContentLoaded', () => {

  // 1. Navigation Header Scroll Effect
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile Navigation Menu Toggle
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      const icon = navToggle.querySelector('i');
      if (navLinks.classList.contains('active')) {
        icon.className = 'fas fa-times';
      } else {
        icon.className = 'fas fa-bars';
      }
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        navToggle.querySelector('i').className = 'fas fa-bars';
      });
    });
  }

  // 2. Typing Animation in Hero
  const words = ["Visual Identities", "UI/UX Experiences", "3D Art & Renders", "Motion Graphics"];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typeTarget = document.getElementById('typing-target');

  function typeEffect() {
    if (!typeTarget) return;
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
      typeTarget.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typeTarget.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
    }

    let typeSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === currentWord.length) {
      typeSpeed = 1500; // Pause at end of word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typeSpeed = 400; // Pause before typing next word
    }

    setTimeout(typeEffect, typeSpeed);
  }

  // Start typing
  if (typeTarget) {
    setTimeout(typeEffect, 800);
  }

  // 3. Scroll Reveal Observer
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  });

  reveals.forEach(el => revealObserver.observe(el));

  // Active Nav Link Observer
  const sections = document.querySelectorAll('section');
  const navItems = document.querySelectorAll('.nav-links a');

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navItems.forEach(item => {
          if (item.getAttribute('href') === `#${id}`) {
            item.classList.add('active');
          } else {
            item.classList.remove('active');
          }
        });
      }
    });
  }, {
    threshold: 0.5
  });

  sections.forEach(sec => navObserver.observe(sec));

  // 4. Portfolio Filters
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      portfolioItems.forEach(item => {
        if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
          item.style.display = 'flex';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.8)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 350);
        }
      });
    });
  });

  // 5. Portfolio Lightbox Modal Details
  const projectDetails = {
    branding: {
      title: "Omni Brand Strategy",
      category: "Branding",
      image: "assets/branding.png",
      description: "A luxury brand development system emphasizing modular layout elements, silver foils, and high-contrast dark space graphics. Perfect for premium physical products and premium modern fintech platforms seeking an upscale, timeless look.",
      client: "Omni Tech Corp",
      date: "Oct 2025",
      role: "Lead Graphic Designer"
    },
    uiux: {
      title: "Nova Fintech Dashboard",
      category: "UI/UX Design",
      image: "assets/uiux.png",
      description: "Next-gen cryptocurrency dashboard UI designed with dark-mode glassmorphic layouts, customized glowing line graphs, and clear tabular ledger typography. Built to provide users an easy, delightful view of active portfolios and market fluctuations.",
      client: "Nova Labs Inc",
      date: "Jan 2026",
      role: "Visual UI Designer"
    },
    packaging: {
      title: "Aero Energy Drink",
      category: "3D & Packaging",
      image: "assets/packaging.png",
      description: "Futuristic aluminum can packaging visual design featuring hyper-saturated cyan/magenta graphics. Modeled and rendered in 3D to show realistic refractions and drops of water on the metal structure for marketing collateral.",
      client: "Aero Beverages",
      date: "Mar 2026",
      role: "3D & Package Designer"
    }
  };

  const lightbox = document.getElementById('lightbox');
  const lightboxClose = document.getElementById('lightbox-close');
  const openLightboxBtns = document.querySelectorAll('.open-lightbox');

  openLightboxBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projId = btn.getAttribute('data-project');
      const data = projectDetails[projId];

      if (data && lightbox) {
        // Set content
        document.getElementById('lightbox-img').setAttribute('src', data.image);
        document.getElementById('lightbox-category').textContent = data.category;
        document.getElementById('lightbox-title').textContent = data.title;
        document.getElementById('lightbox-desc').textContent = data.description;
        document.getElementById('lightbox-client').textContent = data.client;
        document.getElementById('lightbox-date').textContent = data.date;
        document.getElementById('lightbox-role').textContent = data.role;

        // Open modal
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  if (lightboxClose && lightbox) {
    lightboxClose.addEventListener('click', () => {
      lightbox.classList.remove('active');
      document.body.style.overflow = 'auto';
    });

    // Close when clicking outside content
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
      }
    });
  }

  // 6. Brand Sandbox Customization App
  const sandboxPreview = document.getElementById('sandbox-preview');
  const themeTabBtns = document.querySelectorAll('.tab-btn');
  const paletteOptions = document.querySelectorAll('.palette-option');
  const fontSizeSlider = document.getElementById('logo-size-slider');
  const taglineInput = document.getElementById('tagline-input');
  
  const previewLogo = document.getElementById('preview-logo');
  const previewTagline = document.getElementById('preview-tagline');
  const previewDesc = document.getElementById('preview-desc');
  const previewBtn = document.getElementById('preview-btn');

  // Palette definitions
  const palettes = {
    cyber: {
      bg: "#08080c",
      primary: "#00f3ff",
      accent: "#a020f0",
      text: "#f3f3f6",
      muted: "#a0a5b5"
    },
    minimalist: {
      bg: "#f5f5f7",
      primary: "#1d1d1f",
      accent: "#86868b",
      text: "#1d1d1f",
      muted: "#86868b"
    },
    luxury: {
      bg: "#0f0e0c",
      primary: "#d4af37", // Gold
      accent: "#ffffff",
      text: "#f4f1ea",
      muted: "#a39e93"
    },
    playful: {
      bg: "#fff9f2",
      primary: "#ff5e36", // Coral
      accent: "#ffbe0b", // Yellow
      text: "#2b2b2b",
      muted: "#666666"
    }
  };

  // Theme descriptions
  const themes = {
    cyber: {
      logo: '<i class="fas fa-bolt"></i> NEXUS.SYS',
      desc: "An edge-cutting tech brand pushing limits in neural computation and futuristic design interfaces. Built to stand out in the dark."
    },
    minimalist: {
      logo: '<i class="fas fa-circle"></i> ORA',
      desc: "A quiet, clean approach. Focused purely on typography, white space, and subtle details. Elevating the essentials of digital expression."
    },
    luxury: {
      logo: '<i class="fas fa-gem"></i> AURELIA',
      desc: "Exquisite details, bespoke craftsmanship, and refined branding designed for those who appreciate premium aesthetics and high-end services."
    },
    playful: {
      logo: '<i class="fas fa-laugh-beam"></i> POPPY',
      desc: "Bursting with energy and friendliness! A dynamic combination of fun colors and bold shapes that instantly connect with audiences."
    }
  };

  let activeThemeKey = 'cyber';

  function applySandboxChanges() {
    const pal = palettes[activeThemeKey];
    const data = themes[activeThemeKey];

    // Apply colors to preview element container
    sandboxPreview.style.backgroundColor = pal.bg;
    sandboxPreview.style.borderColor = activeThemeKey === 'minimalist' || activeThemeKey === 'playful' ? 'rgba(0,0,0,0.1)' : 'rgba(255, 255, 255, 0.08)';

    // Logo styling
    previewLogo.innerHTML = data.logo;
    previewLogo.style.color = pal.primary;

    // Font family updates based on style
    if (activeThemeKey === 'luxury') {
      previewTagline.style.fontFamily = "'Playfair Display', Georgia, serif";
      previewLogo.style.fontFamily = "'Playfair Display', Georgia, serif";
    } else {
      previewTagline.style.fontFamily = "var(--font-heading)";
      previewLogo.style.fontFamily = "var(--font-heading)";
    }

    // Text updates
    previewTagline.style.color = pal.text;
    if (taglineInput.value.trim() !== '') {
      previewTagline.textContent = taglineInput.value;
    } else {
      if (activeThemeKey === 'cyber') previewTagline.textContent = "BUILDING THE FUTURE";
      if (activeThemeKey === 'minimalist') previewTagline.textContent = "LESS IS MUCH MORE";
      if (activeThemeKey === 'luxury') previewTagline.textContent = "TIMELESS ELEGANCE";
      if (activeThemeKey === 'playful') previewTagline.textContent = "CREATIVE EXPLOSION";
    }

    previewDesc.textContent = data.desc;
    previewDesc.style.color = pal.muted;

    // Apply Button colors
    previewBtn.style.backgroundColor = pal.accent;
    previewBtn.style.color = activeThemeKey === 'minimalist' || activeThemeKey === 'playful' ? '#ffffff' : pal.bg;
    
    // Custom borders or shadows
    if (activeThemeKey === 'cyber') {
      previewBtn.style.boxShadow = `0 4px 15px rgba(160, 32, 240, 0.4)`;
    } else {
      previewBtn.style.boxShadow = 'none';
    }
  }

  // Theme Tab click event
  themeTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      themeTabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      activeThemeKey = btn.getAttribute('data-theme');
      
      // Sync palette option active state
      paletteOptions.forEach(opt => {
        if (opt.getAttribute('data-palette') === activeThemeKey) {
          opt.classList.add('active');
        } else {
          opt.classList.remove('active');
        }
      });

      applySandboxChanges();
    });
  });

  // Palette option click event
  paletteOptions.forEach(opt => {
    opt.addEventListener('click', () => {
      paletteOptions.forEach(o => o.classList.remove('active'));
      opt.classList.add('active');

      activeThemeKey = opt.getAttribute('data-palette');

      // Sync tabs active state
      themeTabBtns.forEach(btn => {
        if (btn.getAttribute('data-theme') === activeThemeKey) {
          btn.classList.add('active');
        } else {
          btn.classList.remove('active');
        }
      });

      applySandboxChanges();
    });
  });

  // Font size slider event
  if (fontSizeSlider) {
    fontSizeSlider.addEventListener('input', (e) => {
      const val = e.target.value;
      const valLabel = document.getElementById('logo-size-val');
      if (valLabel) valLabel.textContent = `${val}px`;
      
      previewLogo.style.fontSize = `${val}px`;
    });
  }

  // Tagline input event
  if (taglineInput) {
    taglineInput.addEventListener('input', () => {
      applySandboxChanges();
    });
  }

  // Initialize sandbox
  applySandboxChanges();

  // 7. Contact Form Simulation
  const contactForm = document.getElementById('contact-form');
  const toast = document.getElementById('toast');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('name');
      const emailInput = document.getElementById('email');
      const messageInput = document.getElementById('message');
      const submitBtn = contactForm.querySelector('button[type="submit"]');

      if (!nameInput || !emailInput || !messageInput || !submitBtn) return;

      const clientName = nameInput.value.trim();
      
      // Change button state
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> TRANSMITTING...';

      setTimeout(() => {
        // Success state
        submitBtn.innerHTML = '<i class="fas fa-check"></i> TRANSMITTED!';
        submitBtn.style.background = 'linear-gradient(135deg, #00f3ff 0%, #00ff7f 100%)';
        
        // Show Toast Notification
        const toastMsg = document.getElementById('toast-msg');
        if (toastMsg) {
          toastMsg.innerHTML = `<strong>Transmission Received!</strong><br>Thanks ${clientName}, Yash will respond shortly.`;
        }
        if (toast) {
          toast.classList.add('active');
          setTimeout(() => {
            toast.classList.remove('active');
          }, 5000);
        }

        // Reset form
        contactForm.reset();

        // Restore button state after some delay
        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
          submitBtn.style.background = '';
        }, 3000);

      }, 1500);

    });
  }

  // 8. Theme Toggle (Dark / Light Mode)
  const themeToggleBtn = document.getElementById('theme-toggle');
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      document.body.classList.toggle('light-theme');
      const icon = themeToggleBtn.querySelector('i');
      if (document.body.classList.contains('light-theme')) {
        icon.className = 'fas fa-moon';
        localStorage.setItem('theme', 'light');
      } else {
        icon.className = 'fas fa-sun';
        localStorage.setItem('theme', 'dark');
      }
    });

    // Check saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      document.body.classList.add('light-theme');
      themeToggleBtn.querySelector('i').className = 'fas fa-moon';
    }
  }

});
