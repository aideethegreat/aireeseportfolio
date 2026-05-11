// Theme toggle
      const html = document.documentElement;
      const toggleTheme = () => {
        const isDark = html.getAttribute("data-theme") === "dark";
        html.setAttribute("data-theme", isDark ? "light" : "dark");
        localStorage.setItem("theme", isDark ? "light" : "dark");
      };
      document
        .getElementById("themeToggle")
        .addEventListener("click", toggleTheme);
      document
        .getElementById("themeToggle2")
        .addEventListener("click", toggleTheme);
      // Restore theme
      const saved = localStorage.getItem("theme");
      if (saved) html.setAttribute("data-theme", saved);

      // Mobile menu
      const hamburger = document.getElementById("hamburger");
      const mobileMenu = document.getElementById("mobileMenu");
      hamburger.addEventListener("click", () =>
        mobileMenu.classList.add("open"),
      );
      document
        .getElementById("mobileClose")
        .addEventListener("click", () => mobileMenu.classList.remove("open"));
      function closeMobile() {
        mobileMenu.classList.remove("open");
      }

      // Portfolio tabs
      function showTab(id, btn) {
        document
          .querySelectorAll(".portfolio-panel")
          .forEach((p) => p.classList.remove("active"));
        document
          .querySelectorAll(".tab-btn")
          .forEach((b) => b.classList.remove("active"));
        document.getElementById("tab-" + id).classList.add("active");
        btn.classList.add("active");
      }

      // Fade-in observer
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) e.target.classList.add("visible");
          });
        },
        { threshold: 0.12 },
      );
      document
        .querySelectorAll(".fade-in")
        .forEach((el) => observer.observe(el));

      // Contact form
      async function handleFormSubmit(e) {
        e.preventDefault();
        const btn    = document.getElementById('submitBtn');
        const toast  = document.getElementById('toast');

        const firstName = document.getElementById('f_firstName').value.trim();
        const lastName  = document.getElementById('f_lastName').value.trim();
        const email     = document.getElementById('f_email').value.trim();
        const service   = document.getElementById('f_service').value;
        const message   = document.getElementById('f_message').value.trim();

        // Validate
        if (!firstName || !email || !service || !message) return;

        btn.textContent = 'Opening Gmail... 🌸';
        btn.disabled = true;

        // Build mailto — opens Gmail compose with everything pre-filled
        const subject = encodeURIComponent(`Portfolio Inquiry: ${service} — from ${firstName} ${lastName}`);
        const body = encodeURIComponent(
          `Hi Aireese! 🌸\n\n` +
          `Name: ${firstName} ${lastName}\n` +
          `Email: ${email}\n` +
          `Service Needed: ${service}\n\n` +
          `Message:\n${message}\n\n` +
          `---\nSent from your portfolio website`
        );

        const mailtoLink = `mailto:denielleafontanilla@gmail.com?subject=${subject}&body=${body}`;
        window.location.href = mailtoLink;

        // Show success toast + reset form after short delay
        setTimeout(() => {
          toast.textContent = '✓ Gmail opened! Just hit Send 🌸';
          toast.style.background = 'var(--accent)';
          toast.classList.add('show');
          document.getElementById('contactForm').reset();
          btn.textContent = 'Send Message ✦';
          btn.disabled = false;
          setTimeout(() => toast.classList.remove('show'), 5000);
        }, 800);
      }

      function sendMessage() {}
      // ========== LIGHTBOX DATA ==========
      const portfolioData = {
        // GRAPHIC DESIGN
        "promo-banner": {
          tag: "Ad Creative",
          title: "Promo Sale Banner",
          desc: "Bold, eye-catching promotional banners crafted for social media and digital ads. Each design is optimized for maximum visibility and click-through, using high-contrast colors and clear CTAs.",
          items: [
            { emoji: "📣", label: "Flash Sale — 50% Off" },
            { emoji: "🛍️", label: "Weekend Deal Banner" },
            { emoji: "🔥", label: "Clearance Sale Ad" },
            { emoji: "💥", label: "Limited Offer Graphic" },
          ],
        },
        "menu-layout": {
          tag: "Menu Design",
          title: "Product / Menu Layout",
          desc: "Clean, appetizing menu and product layout designs for cafes, restaurants, and food brands. Typography and hierarchy are carefully chosen to guide the customer's eye and drive ordering decisions.",
          items: [
            { emoji: "☕", label: "Café Drink Menu" },
            { emoji: "🍰", label: "Pastry Board Layout" },
            { emoji: "🍽️", label: "Full Dine-in Menu" },
            { emoji: "📱", label: "Digital Menu Story" },
          ],
        },
        "newsletter-layout": {
          tag: "Newsletter",
          title: "Newsletter Layout",
          desc: "Structured newsletter templates that are easy to scan and perfectly on-brand. Designed with clear visual hierarchy, CTAs, and scannable sections that keep readers engaged.",
          items: [
            { emoji: "📰", label: "Monthly Digest Header" },
            { emoji: "📋", label: "Feature Story Section" },
            { emoji: "🔗", label: "CTA & Footer Block" },
            { emoji: "🎨", label: "Dark Mode Variant" },
          ],
        },
        "brand-kit": {
          tag: "Branding",
          title: "Brand Identity Kit",
          desc: "Full brand identity packages including logo design, color palette, typography guide, and brand usage samples. Each kit ensures your brand looks consistent across every touchpoint.",
          items: [
            { emoji: "🎯", label: "Primary Logo Design" },
            { emoji: "🎨", label: "Color Palette Guide" },
            { emoji: "🔤", label: "Typography System" },
            { emoji: "📐", label: "Brand Usage Rules" },
            { emoji: "🖼️", label: "Mockup Samples" },
          ],
        },
        "ig-carousel": {
          tag: "Social Media",
          title: "IG Carousel Post",
          desc: "Swipeable carousel posts designed for maximum engagement, saves, and shares. Each slide is crafted to tell a visual story that keeps followers swiping to the very last card.",
          items: [
            { emoji: "📸", label: "Slide 1 — Hook" },
            { emoji: "💡", label: "Slide 2 — Tip #1" },
            { emoji: "✨", label: "Slide 3 — Tip #2" },
            { emoji: "📊", label: "Slide 4 — Results" },
            { emoji: "📲", label: "Slide 5 — CTA" },
          ],
        },
        "launch-banner": {
          tag: "Ad Creative",
          title: "Sale / Launch Banner",
          desc: "High-converting launch and sale graphics for online stores. Designed with urgency, clear pricing, and compelling visuals that drive traffic and boost conversions.",
          items: [
            { emoji: "🛒", label: "Product Launch Hero" },
            { emoji: "💸", label: "Price Drop Graphic" },
            { emoji: "📣", label: "Store Opening Post" },
            { emoji: "🎉", label: "Anniversary Sale Ad" },
          ],
        },
        // VIDEO EDITING
        "reels-edit": {
          tag: "Reels",
          title: "Instagram Reels Edit",
          desc: "Fast-paced, trend-aware Reels edits with satisfying transitions, text overlays, and music sync. Each video is built to hook viewers in the first 3 seconds and maximize watch time.",
          items: [
            { emoji: "🎬", label: "Intro Hook Frame" },
            { emoji: "✂️", label: "Transition Sequence" },
            { emoji: "🎵", label: "Music-Synced Cuts" },
            { emoji: "📱", label: "Final Reel Preview" },
          ],
        },
        "before-after": {
          tag: "Transformation",
          title: "Before & After Video",
          desc: "Dramatic before & after transformation videos that showcase results in a visually satisfying way. Perfect for beauty, cleaning, renovation, and product-based brands.",
          items: [
            { emoji: "⬅️", label: "Before State" },
            { emoji: "⚡", label: "Transformation Moment" },
            { emoji: "➡️", label: "After Result" },
            { emoji: "🌟", label: "Full Edit Preview" },
          ],
        },
        "product-reel": {
          tag: "Reels",
          title: "Product Showcase Reel",
          desc: "Aesthetic product videos with smooth cuts, lifestyle b-roll, and carefully chosen music. These reels make your product the star while building an aspirational brand feeling.",
          items: [
            { emoji: "📹", label: "Product Close-Up" },
            { emoji: "🌿", label: "Lifestyle B-Roll" },
            { emoji: "🎨", label: "Color Graded Frame" },
            { emoji: "🛍️", label: "Final Showcase Cut" },
          ],
        },
        // SOCIAL MEDIA
        "caption-samples": {
          tag: "Captions",
          title: "Caption Writing Samples",
          desc: "Engaging, on-brand captions for product posts, announcements, and storytelling. Each caption is written with the right tone, hook, and CTA to maximize comments and shares.",
          items: [
            { emoji: "✍️", label: "Product Announcement" },
            { emoji: "💬", label: "Engagement Caption" },
            { emoji: "📖", label: "Storytelling Post" },
            { emoji: "🎯", label: "Promotional Caption" },
          ],
        },
        "hashtag-plan": {
          tag: "Strategy",
          title: "Hashtag & Posting Plan",
          desc: "Researched hashtag sets organized by niche with optimal posting schedules for maximum reach. Includes primary, secondary, and community hashtag tiers tailored to your audience.",
          items: [
            { emoji: "#️⃣", label: "Primary Hashtag Set" },
            { emoji: "📅", label: "Posting Schedule" },
            { emoji: "📊", label: "Reach Analytics" },
            { emoji: "🔍", label: "Competitor Research" },
          ],
        },
        // EMAIL
        "monthly-newsletter": {
          tag: "Newsletter",
          title: "Monthly Newsletter Design",
          desc: "Clean, scannable newsletter layouts with headers, CTAs, and on-brand visuals. Built to maximize open rates and click-throughs while maintaining a consistent brand experience.",
          items: [
            { emoji: "💌", label: "Email Header & Hero" },
            { emoji: "📋", label: "Featured Story Block" },
            { emoji: "🔗", label: "CTA Section" },
            { emoji: "📧", label: "Footer & Social Links" },
          ],
        },
        "welcome-series": {
          tag: "Welcome Sequence",
          title: "3-Part Welcome Series",
          desc: "Automated welcome email sequences that warmly introduce your brand and build trust from day one. Includes the welcome, value, and conversion emails, each designed to move subscribers forward.",
          items: [
            { emoji: "👋", label: "Email 1 — Welcome" },
            { emoji: "💡", label: "Email 2 — Your Story" },
            { emoji: "🎁", label: "Email 3 — Offer / CTA" },
          ],
        },
        "launch-email": {
          tag: "Promotional",
          title: "Sale / Launch Email",
          desc: "Urgency-driven emails for product launches, flash sales, and announcements. Designed with persuasive copy, countdown urgency, and strong CTAs that drive immediate action.",
          items: [
            { emoji: "🎉", label: "Launch Day Email" },
            { emoji: "⏰", label: "Countdown Reminder" },
            { emoji: "🔥", label: "Last Chance Email" },
            { emoji: "🛒", label: "Thank You Follow-up" },
          ],
        },
        // ADMIN / VA
        "calendar-mgmt": {
          tag: "Calendar",
          title: "Calendar Management Sample",
          desc: "Color-coded scheduling systems with meeting prep, reminders, and strategic time blocking. Built to eliminate double-bookings, protect focus time, and keep everything running on schedule.",
          items: [
            { emoji: "📅", label: "Weekly Overview" },
            { emoji: "🎨", label: "Color-Coded Categories" },
            { emoji: "⏰", label: "Reminders & Prep Notes" },
            { emoji: "🔒", label: "Focus Time Blocks" },
          ],
        },
        "sheets-db": {
          tag: "Data Entry",
          title: "Google Sheets Database",
          desc: "Organized spreadsheets for client tracking, inventory, leads, and reports. Each sheet is designed with clean formatting, dropdown validation, and formulas that make data management effortless.",
          items: [
            { emoji: "📊", label: "Client Tracker Sheet" },
            { emoji: "📦", label: "Inventory Dashboard" },
            { emoji: "💼", label: "Lead Management Table" },
            { emoji: "📈", label: "Monthly Report View" },
          ],
        },
        "task-tracker": {
          tag: "Admin Support",
          title: "Task & Project Tracker",
          desc: "Notion and Trello board setups for complete project management and workflow visibility. Customized to your team's needs with status tracking, deadlines, and priority labels.",
          items: [
            { emoji: "📝", label: "Notion Board Setup" },
            { emoji: "📋", label: "Trello Kanban View" },
            { emoji: "✅", label: "Task Status System" },
            { emoji: "🗂️", label: "Project Timeline View" },
          ],
        },
      };

      // Card-to-data mapping
      const cardMap = [
        "promo-banner",
        "menu-layout",
        "newsletter-layout",
        "brand-kit",
        "ig-carousel",
        "launch-banner", // design
        "reels-edit",
        "before-after",
        "product-reel", // video
        "caption-samples",
        "hashtag-plan", // social
        "monthly-newsletter",
        "welcome-series",
        "launch-email", // email
        "calendar-mgmt",
        "sheets-db",
        "task-tracker", // admin
      ];

      // Assign data-keys to all port-cards
      document.querySelectorAll(".port-card").forEach((card, i) => {
        const key = cardMap[i];
        if (key) {
          card.setAttribute("data-portfolio", key);
          card.addEventListener("click", () => openLightbox(key));
        }
      });

      // Lightbox state
      let lbItems = [];

      function openLightbox(key) {
        const data = portfolioData[key];
        if (!data) return;
        document.getElementById("lbTag").textContent = data.tag;
        document.getElementById("lbTitle").textContent = data.title;
        document.getElementById("lbDesc").textContent = data.desc;
        document.getElementById("lbGrid").innerHTML = data.items
          .map(
            (it) => `
    <div class="lb-img-item">
      <span>${it.emoji}</span>
      <span class="lb-img-label">${it.label}</span>
    </div>
  `,
          )
          .join("");
        document.getElementById("lightboxOverlay").classList.add("open");
        document.body.style.overflow = "hidden";
      }

      function closeLightbox() {
        document.getElementById("lightboxOverlay").classList.remove("open");
        document.body.style.overflow = "";
      }

      function closeLightboxOutside(e) {
        if (e.target === document.getElementById("lightboxOverlay"))
          closeLightbox();
      }

      // ========== CARD HOVER SLIDESHOW ==========
      document.querySelectorAll(".port-card").forEach((card) => {
        const key = card.getAttribute("data-portfolio");
        if (!key || !portfolioData[key]) return;

        const items = portfolioData[key].items;
        if (items.length < 2) return;

        const thumb = card.querySelector(".port-thumb");
        const icon = thumb.querySelector(".thumb-icon");
        const interval = 750; // ms per slide
        let idx = 0,
          timer = null,
          slides = [],
          dots = [],
          bar = null;

        // Build hover slides
        items.forEach((it, i) => {
          const el = document.createElement("div");
          el.className = "hover-slide";
          el.textContent = it.emoji;
          thumb.appendChild(el);
          slides.push(el);
        });

        // Build dots
        const dotsWrap = document.createElement("div");
        dotsWrap.className = "slide-dots";
        items.forEach((_, i) => {
          const d = document.createElement("div");
          d.className = "slide-dot" + (i === 0 ? " active" : "");
          dotsWrap.appendChild(d);
          dots.push(d);
        });
        thumb.appendChild(dotsWrap);

        // Progress bar
        bar = document.createElement("div");
        bar.className = "slide-progress";
        thumb.appendChild(bar);

        function showSlide(i) {
          slides.forEach((s, si) => s.classList.toggle("visible", si === i));
          dots.forEach((d, di) => d.classList.toggle("active", di === i));
          // animate progress bar
          bar.style.transition = "none";
          bar.style.width = "0%";
          requestAnimationFrame(() => {
            bar.style.transition = `width ${interval}ms linear`;
            bar.style.width = "100%";
          });
        }

        card.addEventListener("mouseenter", () => {
          icon.classList.add("hidden");
          idx = 0;
          showSlide(idx);
          timer = setInterval(() => {
            idx = (idx + 1) % items.length;
            showSlide(idx);
          }, interval);
        });

        card.addEventListener("mouseleave", () => {
          clearInterval(timer);
          slides.forEach((s) => s.classList.remove("visible"));
          icon.classList.remove("hidden");
          bar.style.transition = "none";
          bar.style.width = "0%";
        });
      });

      // ========== MUSIC PLAYER ==========
      // (removed — music player has been replaced with the features strip)

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (!prefersReducedMotion) {
        const blob1 = document.querySelector(".blob1");
        const blob2 = document.querySelector(".blob2");
        const blob3 = document.querySelector(".blob3");
        const aboutImg = document.querySelector(".about-img");

        // Smooth lerp target
        let currentY = window.scrollY;
        let targetY = window.scrollY;

        window.addEventListener(
          "scroll",
          () => {
            targetY = window.scrollY;
          },
          { passive: true },
        );

        function parallaxLoop() {
          currentY += (targetY - currentY) * 0.08;
          const sy = currentY;

          if (blob1) blob1.style.transform = `translateY(${sy * 0.18}px)`;
          if (blob2) blob2.style.transform = `translateY(${sy * -0.14}px)`;
          if (blob3)
            blob3.style.transform = `translateY(${sy * 0.24}px) translateX(${sy * 0.04}px)`;

          if (aboutImg) {
            const rect = aboutImg.closest("section").getBoundingClientRect();
            const offset = (window.innerHeight - rect.top) * 0.07;
            aboutImg.style.transform = `translateY(${-offset}px)`;
          }

          requestAnimationFrame(parallaxLoop);
        }

        requestAnimationFrame(parallaxLoop);
      }

      // ========== PORTFOLIO CATEGORY MODAL ==========
      const overlay    = document.getElementById('portfolioModalOverlay');
      const modal      = document.getElementById('portfolioModal');
      const modalIcon  = document.getElementById('modalIcon');
      const modalTitle = document.getElementById('modalTitle');
      const modalSub   = document.getElementById('modalSubtitle');
      const modalGrid  = document.getElementById('modalImgGrid');
      const modalClose = document.getElementById('modalClose');

      const iconBgMap = {
        coral: 'var(--accent3)', pink: 'var(--pink2)',
        lav: 'var(--lavender2)', sage: 'var(--sage2)', peach: '#fff0e6'
      };

      // Zoom state
      let zoomImages = [];
      let zoomIndex  = 0;
      const zoomOverlay = document.getElementById('zoomOverlay');
      const zoomImg     = document.getElementById('zoomImg');
      const zoomCounter = document.getElementById('zoomCounter');
      const zoomClose   = document.getElementById('zoomClose');
      const zoomPrev    = document.getElementById('zoomPrev');
      const zoomNext    = document.getElementById('zoomNext');

      function openZoom(images, idx) {
        zoomImages = images;
        zoomIndex  = idx;
        showZoom();
        zoomOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
      function showZoom() {
        zoomImg.src = zoomImages[zoomIndex];
        zoomCounter.textContent = (zoomIndex + 1) + ' / ' + zoomImages.length;
      }
      function closeZoom() {
        zoomOverlay.classList.remove('open');
        document.body.style.overflow = '';
      }
      zoomClose.addEventListener('click', closeZoom);
      zoomOverlay.addEventListener('click', e => { if (e.target === zoomOverlay) closeZoom(); });
      zoomPrev.addEventListener('click', e => {
        e.stopPropagation();
        zoomIndex = (zoomIndex - 1 + zoomImages.length) % zoomImages.length;
        showZoom();
      });
      zoomNext.addEventListener('click', e => {
        e.stopPropagation();
        zoomIndex = (zoomIndex + 1) % zoomImages.length;
        showZoom();
      });

      function openPortfolioModal(card) {
        const title    = card.dataset.title;
        const subtitle = card.dataset.subtitle;
        const icon     = card.dataset.icon;
        const iconBg   = card.dataset.iconBg;
        const images   = JSON.parse(card.dataset.images);

        modalIcon.textContent      = icon;
        modalIcon.style.background = iconBgMap[iconBg] || 'var(--surface2)';
        modalTitle.textContent     = title;
        modalSub.innerHTML         = subtitle;

        modalGrid.className = 'modal-img-grid';
        modalGrid.innerHTML = '';
        const srcs = images.map(i => i.src);
        images.forEach((imgData, idx) => {
          const item = document.createElement('div');
          item.className = 'modal-img-item';
          const imgEl = document.createElement('img');
          imgEl.src = imgData.src;
          imgEl.alt = title;
          imgEl.loading = 'lazy';
          item.appendChild(imgEl);
          item.addEventListener('click', () => openZoom(srcs, idx));
          modalGrid.appendChild(item);
        });

        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
      }

      function closePortfolioModal() {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
      }

      document.querySelectorAll('.cat-card').forEach(card => {
        card.addEventListener('click', () => openPortfolioModal(card));
      });
      modalClose.addEventListener('click', closePortfolioModal);
      overlay.addEventListener('click', e => { if (e.target === overlay) closePortfolioModal(); });
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape') { closeZoom(); closePortfolioModal(); }
        if (e.key === 'ArrowLeft')  { if (zoomOverlay.classList.contains('open')) { zoomIndex = (zoomIndex - 1 + zoomImages.length) % zoomImages.length; showZoom(); } }
        if (e.key === 'ArrowRight') { if (zoomOverlay.classList.contains('open')) { zoomIndex = (zoomIndex + 1) % zoomImages.length; showZoom(); } }
      });

// ========== MUSIC PLAYER ==========
(function () {
  const music = document.getElementById("bgMusic");
  const playBtn = document.getElementById("mpPlayBtn");
  const trackFill = document.getElementById("mpTrackFill");
  const trackBar = document.getElementById("mpTrackBar");
  const volIco = document.getElementById("mpVolIco");
  const volRange = document.getElementById("mpVolRange");

  if (!music) return;

  music.volume = 0.2;
  music.loop = true;
  music.muted = false;

  if (volRange) {
    volRange.value = 20;
    volRange.style.background =
      "linear-gradient(to right, var(--accent) 20%, var(--border) 20%)";
  }

  let barTimer = null;

  function updatePlayIcon() {
    if (playBtn) playBtn.textContent = music.paused ? "▶" : "⏸";
  }

  function updateVolumeIcon() {
    if (volIco) volIco.textContent = music.muted || music.volume === 0 ? "🔇" : "🔊";
  }

  function startBar() {
    clearInterval(barTimer);
    barTimer = setInterval(() => {
      if (music.duration && trackFill) {
        trackFill.style.width = (music.currentTime / music.duration) * 100 + "%";
      }
    }, 300);
  }

  function stopBar() {
    clearInterval(barTimer);
  }

  async function playMusic() {
    try {
      music.muted = false;
      music.volume = volRange ? volRange.value / 100 : 0.2;
      await music.play();
      updatePlayIcon();
      updateVolumeIcon();
      startBar();
    } catch (err) {
      // Browser blocked autoplay with sound. The play button will still work.
      updatePlayIcon();
      console.log("Autoplay blocked. Click the play button to start music.");
    }
  }

  window.addEventListener("load", playMusic);

  // Browser-safe fallback: start after the first click/key press/touch.
  const startAfterInteraction = () => {
    playMusic();
    document.removeEventListener("click", startAfterInteraction);
    document.removeEventListener("keydown", startAfterInteraction);
    document.removeEventListener("touchstart", startAfterInteraction);
  };

  document.addEventListener("click", startAfterInteraction, { once: true });
  document.addEventListener("keydown", startAfterInteraction, { once: true });
  document.addEventListener("touchstart", startAfterInteraction, { once: true });

  if (playBtn) {
    playBtn.addEventListener("click", (e) => {
      e.stopPropagation();

      if (music.paused) {
        playMusic();
      } else {
        music.pause();
        updatePlayIcon();
        stopBar();
      }
    });
  }

  if (trackBar) {
    trackBar.addEventListener("click", (e) => {
      if (music.duration) {
        const r = trackBar.getBoundingClientRect();
        music.currentTime = ((e.clientX - r.left) / r.width) * music.duration;
      }
    });
  }

  if (volIco) {
    volIco.addEventListener("click", (e) => {
      e.stopPropagation();
      music.muted = !music.muted;
      updateVolumeIcon();
    });
  }

  if (volRange) {
    volRange.addEventListener("input", () => {
      music.volume = volRange.value / 100;
      music.muted = music.volume === 0;
      updateVolumeIcon();

      const pct = volRange.value + "%";
      volRange.style.background =
        `linear-gradient(to right, var(--accent) ${pct}, var(--border) ${pct})`;
    });
  }

  music.addEventListener("play", updatePlayIcon);
  music.addEventListener("pause", updatePlayIcon);
  updatePlayIcon();
  updateVolumeIcon();
})();