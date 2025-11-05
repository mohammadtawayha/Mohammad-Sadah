document.addEventListener('DOMContentLoaded', function() {
  // Intro Screen
  const intro = document.getElementById("intro-screen");
  
  setTimeout(() => {
    intro.style.opacity = "0";
    
    setTimeout(() => {
      intro.style.display = "none";
    }, 1000);
  }, 1500);
  
  // Load images and text in hero section
  const img = document.getElementById("hero-img");
  const name = document.getElementById("hero-name");
  const title = document.getElementById("hero-title");
  const welcomeText = document.querySelector(".welcome-text");
  
  setTimeout(() => {
    img.style.opacity = "1";
    img.style.transform = "translateY(0)";
    
    name.style.opacity = "1";
    name.style.transform = "translateY(0)";
    
    if (title) {
      title.style.opacity = "1";
      title.style.transform = "translateY(0)";
    }
    
    if (welcomeText) {
      welcomeText.style.opacity = "1";
      welcomeText.style.transform = "translateY(0)";
    }
  }, 500);
  
  // Mobile menu
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  const body = document.querySelector('body');
  
  mobileMenuBtn.addEventListener('click', function() {
    navLinks.classList.toggle('active');
    this.innerHTML = navLinks.classList.contains('active') ? 
      '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
    
    
    if (navLinks.classList.contains('active')) {
      body.style.overflow = 'hidden';
    } else {
      body.style.overflow = 'auto';
    }
  });
  
  // Close menu when clicking on a link
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
      body.style.overflow = 'auto';
    });
  });
  
  // Close menu when clicking outside
  document.addEventListener('click', function(e) {
    if (!navLinks.contains(e.target) && !mobileMenuBtn.contains(e.target) && navLinks.classList.contains('active')) {
      navLinks.classList.remove('active');
      mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
      body.style.overflow = 'auto';
    }
  });
  
  // Contact form
  const contactForm = document.getElementById("contact-form");
  
  contactForm.addEventListener("submit", function(e) {
    e.preventDefault();
    
    // Simulate form submission
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
      alert("Thank you! Your message has been sent successfully.");
      contactForm.reset();
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
    }, 1500);
  });
  
  // Smooth scrolling
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: 'smooth'
        });
      }
    });
  });
  
  // Show sections on scroll
  const sections = document.querySelectorAll("section");
  
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  }, {
    threshold: 0.1
  });
  
  sections.forEach(section => {
    observer.observe(section);
  });
  
  // Back to top button
  const backToTopBtn = document.getElementById("backToTop");
  
  window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });
  
  
});
