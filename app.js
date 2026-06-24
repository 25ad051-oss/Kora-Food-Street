document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Sticky Header scroll behavior
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 2. Mobile Navigation Toggle
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    // Close mobile menu when links are clicked
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }

  // 3. Scroll Active Link Highlighter
  const sections = document.querySelectorAll('section');
  const navItems = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= (sectionTop - 150)) {
        current = section.getAttribute('id');
      }
    });

    navItems.forEach(item => {
      item.classList.remove('active');
      if (item.getAttribute('href') === `#${current}`) {
        item.classList.add('active');
      }
    });
  });

  // 4. Global Flavors Interactive Selector
  const hotspots = document.querySelectorAll('.map-hotspot');
  const panelTag = document.getElementById('panel-tag');
  const panelTitle = document.getElementById('panel-title');
  const panelDesc = document.getElementById('panel-desc');
  const panelHighlights = document.getElementById('panel-highlights');

  const flavorData = {
    indian: {
      tag: "Traditional & Spiced",
      title: "Indian Cuisine",
      desc: "Indulge in the true taste of home. From rich north Indian gravies and butter naans to sizzling hot South Indian tiffin items, we celebrate the full diversity of our country's rich culinary roots.",
      highlights: ["Tandoori Charred Delights", "Dum Biryanis", "Butter Gravies", "Spiced Street Samosas"]
    },
    arabian: {
      tag: "Middle Eastern Flavors",
      title: "Arabian Cuisine",
      desc: "Experience authentic spices from the Levant. Our stalls feature slow-roasted chicken shawarmas wrapped in hot khubz, succulent grilled mutton kebabs, and aromatic mandi rice dishes.",
      highlights: ["Spit-Fire Shawarma", "Mandi Rice Concepts", "Hummus & Falafel Platters", "Charcoal Grilled Grills"]
    },
    italian: {
      tag: "Wood-Fired & Fresh",
      title: "Italian Cuisine",
      desc: "Delight in Mediterranean comfort classics. Hand-stretched pizzas baked in stone ovens, freshly tossed pastas in signature marinara and alfredo sauces, and crispy garlic breads.",
      highlights: ["Stone-Oven Pizzas", "Creamy Alfredo Pastas", "Cheesy Garlic Crusts", "Tiramisu & Desserts"]
    },
    asian: {
      tag: "Wok & Steamer Classics",
      title: "Asian Cuisine",
      desc: "Taste the vibrant food stalls of East Asia. Enjoy steaming hot dim sums in bamboo baskets, spicy street noodles tossed in high-heat woks, comforting ramen, and sweet bubble teas.",
      highlights: ["High-Flame Wok Noodles", "Bamboo-Steamed Dim Sums", "Spicy Ramen Bowls", "Boba Tea Stations"]
    },
    street: {
      tag: "Vibrant Local Bites",
      title: "Street Food Favorites",
      desc: "Capture the raw energy of street vendors. Savor crispy hollow puris filled with spiced mint water (Pani Puri), buttery crushed flatbreads with gravies (Chur Chur Naan), and sweet street-side shakes.",
      highlights: ["Soggy Pani Puris", "Flaky Chur Chur Naan", "Spiced Chaat Plates", "Turkish Coffee Boba Shakes"]
    }
  };

  hotspots.forEach(spot => {
    spot.addEventListener('click', () => {
      // Toggle active states
      hotspots.forEach(h => h.classList.remove('active'));
      spot.classList.add('active');

      const flavor = spot.getAttribute('data-flavor');
      const data = flavorData[flavor];

      if (data) {
        // Update content panel with animations
        panelTag.style.opacity = '0';
        panelTitle.style.opacity = '0';
        panelDesc.style.opacity = '0';
        panelHighlights.style.opacity = '0';
        
        setTimeout(() => {
          panelTag.textContent = data.tag;
          panelTitle.textContent = data.title;
          panelDesc.textContent = data.desc;
          
          // Clear and rebuild highlights
          panelHighlights.innerHTML = '';
          data.highlights.forEach(hl => {
            const div = document.createElement('div');
            div.className = 'flavor-highlight';
            div.innerHTML = `<span class="flavor-highlight-bullet"></span><span class="flavor-highlight-text">${hl}</span>`;
            panelHighlights.appendChild(div);
          });

          // Fade back in
          panelTag.style.opacity = '1';
          panelTitle.style.opacity = '1';
          panelDesc.style.opacity = '1';
          panelHighlights.style.opacity = '1';
        }, 300);
      }
    });
  });

  // Add transition styles to js-updated panel elements
  [panelTag, panelTitle, panelDesc, panelHighlights].forEach(el => {
    if (el) el.style.transition = 'opacity 0.3s ease';
  });


  // 5. Auto-scrolling Review Carousel
  const track = document.getElementById('reviews-track');
  const dots = document.querySelectorAll('.review-dot');
  let currentSlide = 0;
  let slideInterval;

  function updateSlide(index) {
    currentSlide = index;
    // Shift track
    track.style.transform = `translateX(-${index * 100}%)`;
    
    // Update dots
    dots.forEach(d => d.classList.remove('active'));
    dots[index].classList.add('active');
  }

  function startAutoSlide() {
    slideInterval = setInterval(() => {
      let nextSlide = (currentSlide + 1) % dots.length;
      updateSlide(nextSlide);
    }, 5000);
  }

  function stopAutoSlide() {
    clearInterval(slideInterval);
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      stopAutoSlide();
      const index = parseInt(dot.getAttribute('data-slide'));
      updateSlide(index);
      startAutoSlide();
    });
  });

  // Pause carousel on hover
  const carouselContainer = document.querySelector('.reviews-carousel-container');
  if (carouselContainer) {
    carouselContainer.addEventListener('mouseenter', stopAutoSlide);
    carouselContainer.addEventListener('mouseleave', startAutoSlide);
  }

  startAutoSlide(); // Launch slider


  // 6. FAQ Accordion behavior
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-question-btn');
    
    btn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Collapse all FAQ items first
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        otherItem.querySelector('.faq-question-btn').setAttribute('aria-expanded', 'false');
      });

      // Toggle clicked item
      if (!isActive) {
        item.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // 7. Scroll Animations Observer
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const animatedSections = document.querySelectorAll('.fade-in-section');
  animatedSections.forEach(section => {
    observer.observe(section);
  });

  // 8. Smooth scrolling for anchors
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const offset = 85; 
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // Table reservation feedback
  const reserveBtns = document.querySelectorAll('a[href="#visit"]');
  reserveBtns.forEach(btn => {
    if (btn.id === 'btn-reserve-header' || btn.id === 'hero-btn-reserve' || btn.id === 'final-btn-reserve' || btn.classList.contains('sticky-reserve-btn')) {
      btn.addEventListener('click', () => {
        showToast("Welcome to Kora! Choose your preferred time at the counter.");
      });
    }
  });

  // Helper toast alert function
  function showToast(message) {
    let toast = document.getElementById('kora-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'kora-toast';
      toast.style.position = 'fixed';
      toast.style.bottom = '30px';
      toast.style.left = '30px';
      toast.style.backgroundColor = '#121212';
      toast.style.color = '#ffffff';
      toast.style.border = '1px solid #d4af37';
      toast.style.padding = '1.1rem 2.2rem';
      toast.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
      toast.style.fontFamily = "'Plus Jakarta Sans', sans-serif";
      toast.style.fontSize = '0.9rem';
      toast.style.fontWeight = '700';
      toast.style.zIndex = '2000';
      toast.style.transition = 'all 0.3s ease';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.style.opacity = '1';
    toast.style.transform = 'translateY(0)';
    
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
    }, 4000);
  }
});
