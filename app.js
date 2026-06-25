/**
 * Aether Prism - Core JS Logic
 * Crafted by Arjun
 */

// 1. Global Product Configurations - Easy to edit in the future
const PRODUCT_CONFIG = {
  name: "Aether Prism",
  tagline: "The Future of Augmented Reality",
  price: "$299.00",
  shipping: "$15.00",
  tax: "$24.90",
  total: "$338.90",
  description: "Experience the next evolution of human-computer interaction. Aether Prism projects sharp, glowing holographic displays directly into your field of view, powered by silent neural-link syncing and real-time environment depth scanning.",
  colors: [
    { name: "Cyan Spark", primary: "#00f5ff", secondary: "#bd00ff" },
    { name: "Neon Emerald", primary: "#00ff87", secondary: "#60efff" },
    { name: "Solar Flare", primary: "#ff007f", secondary: "#ffaa00" },
    { name: "Hyper Purple", primary: "#9b51e0", secondary: "#3080ff" }
  ]
};

// 2. DOM Initialization & Shared Utilities
document.addEventListener("DOMContentLoaded", () => {
  setupNavbar();
  highlightActiveLink();
  
  // Page-specific initializers
  const pagePath = window.location.pathname;
  
  if (pagePath.includes("product.html")) {
    initProductCustomizer();
  } else if (pagePath.includes("specs.html")) {
    initSpecsDashboard();
  } else if (pagePath.includes("checkout.html")) {
    initCheckoutFlow();
  } else if (pagePath.includes("about.html")) {
    initAboutSandbox();
  }
});

// Setup Mobile Navigation Menu
function setupNavbar() {
  const menuBtn = document.querySelector(".menu-btn");
  const navMenu = document.querySelector("nav");
  
  if (menuBtn && navMenu) {
    menuBtn.addEventListener("click", () => {
      navMenu.classList.toggle("active");
      menuBtn.innerHTML = navMenu.classList.contains("active") ? "✕" : "☰";
    });
  }
}

// Highlight the current page in navigation
function highlightActiveLink() {
  const path = window.location.pathname.split("/").pop() || "index.html";
  const navLinks = document.querySelectorAll(".nav-link");
  
  navLinks.forEach(link => {
    const href = link.getAttribute("href");
    if (href === path) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

// 3. Page 2: Product Customizer Logic
function initProductCustomizer() {
  const swatches = document.querySelectorAll(".swatch");
  const modelOptions = document.querySelectorAll(".card-option");
  const configName = document.querySelector(".config-product-name");
  const configPrice = document.querySelector(".config-product-price");
  const previewImage = document.querySelector(".product-image");
  
  if (configName) configName.textContent = PRODUCT_CONFIG.name;
  if (configPrice) configPrice.textContent = PRODUCT_CONFIG.price;

  // Swatch Color Clicking
  swatches.forEach((swatch, index) => {
    // Apply background colors to swatches based on config
    if (PRODUCT_CONFIG.colors[index]) {
      swatch.style.background = `linear-gradient(135deg, ${PRODUCT_CONFIG.colors[index].primary}, ${PRODUCT_CONFIG.colors[index].secondary})`;
    }
    
    swatch.addEventListener("click", () => {
      swatches.forEach(s => s.classList.remove("active"));
      swatch.classList.add("active");
      
      // Update site color scheme theme variables in real-time
      const selectedColor = PRODUCT_CONFIG.colors[index];
      if (selectedColor) {
        document.documentElement.style.setProperty("--color-primary", selectedColor.primary);
        document.documentElement.style.setProperty("--color-secondary", selectedColor.secondary);
        
        // Add visual glowing border feedback
        const customizerPreview = document.querySelector(".customizer-preview");
        if (customizerPreview) {
          customizerPreview.style.boxShadow = `0 15px 30px rgba(${hexToRgb(selectedColor.primary)}, 0.05)`;
          customizerPreview.style.borderColor = `rgba(${hexToRgb(selectedColor.primary)}, 0.2)`;
        }
      }
    });
  });

  // Model variant switching
  modelOptions.forEach(option => {
    option.addEventListener("click", () => {
      modelOptions.forEach(opt => opt.classList.remove("active"));
      option.classList.add("active");
      
      // Update price based on configuration tier
      const isPro = option.dataset.model === "pro";
      if (configPrice) {
        configPrice.textContent = isPro ? "$499.00" : "$299.00";
      }
    });
  });
}

// Helper to convert hex to RGB values
function hexToRgb(hex) {
  let r = 0, g = 0, b = 0;
  // 3 digits
  if (hex.length == 4) {
    r = parseInt(hex[1] + hex[1], 16);
    g = parseInt(hex[2] + hex[2], 16);
    b = parseInt(hex[3] + hex[3], 16);
  } else if (hex.length == 7) {
    r = parseInt(hex[1] + hex[2], 16);
    g = parseInt(hex[3] + hex[4], 16);
    b = parseInt(hex[5] + hex[6], 16);
  }
  return `${r}, ${g}, ${b}`;
}

// 4. Page 3: Tech Specs Dial & Gauges Animations
function initSpecsDashboard() {
  // Animate linear gauges
  setTimeout(() => {
    const progressBars = document.querySelectorAll(".gauge-bar-inner");
    progressBars.forEach(bar => {
      const targetPercent = bar.dataset.targetPercent || "0";
      bar.style.width = `${targetPercent}%`;
    });
    
    // Animate radial circular dials
    const dials = document.querySelectorAll(".radial-fill");
    dials.forEach(dial => {
      const targetPercent = dial.dataset.targetPercent || "0";
      const radius = 45; // defined in SVG r="45"
      const circumference = 2 * Math.PI * radius; // ~282.7
      
      // Calculate offset: 283 is empty, 0 is full
      const offset = circumference - (targetPercent / 100) * circumference;
      dial.style.strokeDashoffset = offset;
    });
  }, 300);
}

// 5. Page 4: Checkout Form and Interactive Mock Card
function initCheckoutFlow() {
  const cardNumInput = document.getElementById("card-number");
  const cardHolderInput = document.getElementById("card-name");
  const cardExpiryInput = document.getElementById("card-expiry");
  const cardCvvInput = document.getElementById("card-cvv");
  
  const cardNumDisplay = document.querySelector(".card-number-display");
  const cardHolderDisplay = document.querySelector(".card-holder-value");
  const cardExpiryDisplay = document.querySelector(".card-expiry-value");
  const cardMockup = document.querySelector(".credit-card-mockup");
  
  const checkoutForm = document.getElementById("payment-checkout-form");
  const successOverlay = document.querySelector(".success-overlay");
  const closeSuccessBtn = document.getElementById("btn-close-success");
  
  // Real-time synchronization card inputs -> card visualizer
  if (cardNumInput) {
    cardNumInput.addEventListener("input", (e) => {
      // Format spaces every 4 digits
      let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
      let formatted = "";
      for (let i = 0; i < value.length; i++) {
        if (i > 0 && i % 4 === 0) formatted += " ";
        formatted += value[i];
      }
      e.target.value = formatted;
      cardNumDisplay.textContent = formatted || "•••• •••• •••• ••••";
    });
  }
  
  if (cardHolderInput) {
    cardHolderInput.addEventListener("input", (e) => {
      cardHolderDisplay.textContent = e.target.value.toUpperCase() || "YOUR NAME HERE";
    });
  }
  
  if (cardExpiryInput) {
    cardExpiryInput.addEventListener("input", (e) => {
      let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
      if (value.length > 2) {
        e.target.value = value.substring(0, 2) + "/" + value.substring(2, 4);
      } else {
        e.target.value = value;
      }
      cardExpiryDisplay.textContent = e.target.value || "MM/YY";
    });
  }

  // Card perspective styling on CVV focus (Optional card tilt/glow)
  if (cardCvvInput && cardMockup) {
    cardCvvInput.addEventListener("focus", () => {
      cardMockup.style.transform = "rotateY(10deg) scale(1.02)";
      cardMockup.style.boxShadow = "0 30px 50px rgba(189, 0, 255, 0.25)";
    });
    
    cardCvvInput.addEventListener("blur", () => {
      cardMockup.style.transform = "none";
      cardMockup.style.boxShadow = "0 20px 40px rgba(0, 0, 0, 0.4)";
    });
  }

  // Handle Checkout submission
  if (checkoutForm) {
    checkoutForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      // Trigger success window overlay
      if (successOverlay) {
        successOverlay.classList.add("active");
        triggerConfettiGlow();
      }
    });
  }

  if (closeSuccessBtn && successOverlay) {
    closeSuccessBtn.addEventListener("click", () => {
      successOverlay.classList.remove("active");
      checkoutForm.reset();
      // Restore card text defaults
      if (cardNumDisplay) cardNumDisplay.textContent = "•••• •••• •••• ••••";
      if (cardHolderDisplay) cardHolderDisplay.textContent = "YOUR NAME HERE";
      if (cardExpiryDisplay) cardExpiryDisplay.textContent = "MM/YY";
    });
  }
}

// Confetti background particles on checkout completion
function triggerConfettiGlow() {
  const container = document.querySelector(".success-card");
  if (!container) return;

  for (let i = 0; i < 30; i++) {
    const particle = document.createElement("div");
    particle.style.position = "absolute";
    particle.style.width = `${Math.random() * 8 + 4}px`;
    particle.style.height = `${Math.random() * 8 + 4}px`;
    particle.style.background = Math.random() > 0.5 ? "var(--color-primary)" : "var(--color-accent)";
    particle.style.borderRadius = "50%";
    particle.style.top = "50%";
    particle.style.left = "50%";
    particle.style.pointerEvents = "none";
    
    // Animate coordinates outward
    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * 120 + 40;
    const destX = Math.cos(angle) * distance;
    const destY = Math.sin(angle) * distance;
    
    particle.animate([
      { transform: "translate(-50%, -50%) scale(1)", opacity: 1 },
      { transform: `translate(calc(-50% + ${destX}px), calc(-50% + ${destY}px)) scale(0)`, opacity: 0 }
    ], {
      duration: Math.random() * 800 + 600,
      easing: "cubic-bezier(0.1, 0.8, 0.3, 1)",
      fill: "forwards"
    });
    
    container.appendChild(particle);
    
    // Clean up
    setTimeout(() => {
      particle.remove();
    }, 1500);
  }
}

// 6. Page 5: About & Development Sandbox Hooks
function initAboutSandbox() {
  const runCodeBtn = document.getElementById("btn-run-code");
  const consoleOutput = document.getElementById("console-output");
  
  if (runCodeBtn && consoleOutput) {
    runCodeBtn.addEventListener("click", () => {
      consoleOutput.innerHTML = "Initializing Sandbox Engine...\n";
      
      setTimeout(() => {
        consoleOutput.innerHTML += "[Hook initialized] 3D canvas viewport configured.\n";
      }, 500);
      
      setTimeout(() => {
        consoleOutput.innerHTML += "[Hook initialized] Stable Diffusion render pipeline ready.\n";
      }, 1000);
      
      setTimeout(() => {
        consoleOutput.innerHTML += "SUCCESS: Ready to integrate Three.js & SD Visuals by Arjun!\n";
      }, 1500);
    });
  }
}
