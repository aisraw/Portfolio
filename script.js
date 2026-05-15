 /* CUSTOM CURSOR */
    const cursor = document.getElementById('cursor');
    const ring   = document.getElementById('cursor-ring');

    document.addEventListener('mousemove', e => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top  = e.clientY + 'px';
      ring.style.left   = e.clientX + 'px';
      ring.style.top    = e.clientY + 'px';
    });

    document.querySelectorAll('a,button,.skill-card,.clip-social,.glass,.hobby-card,.brand-letter,footer').forEach(el => {
      el.addEventListener('mouseenter', () => {
        ring.style.width       = '60px';
        ring.style.height      = '60px';
        ring.style.borderColor = '#0077cc';
        ring.style.boxShadow   = '0 0 18px rgba(0,119,204,.45)';
      });
      el.addEventListener('mouseleave', () => {
        ring.style.width       = '36px';
        ring.style.height      = '36px';
        ring.style.borderColor = '#e85d04';
        ring.style.boxShadow   = '0 0 12px rgba(232,93,4,.25)';
      });
    });

    /* SCROLL REVEAL */
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    }, { threshold: .1 });

    document.querySelectorAll('.reveal').forEach(el => io.observe(el));

    /* SMOOTH SCROLL */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    /* TYPED TEXT */
    (function () {
      const words = ["C & C++", "Python & ML", "Oracle SQL", "DSA", "Game Dev", "AI & ML"];
      let wi = 0, ci = 0, del = false;
      const el = document.getElementById('typed-hero');
      if (!el) return;
      function type() {
        const w = words[wi];
        if (!del) {
          el.textContent = w.slice(0, ci + 1);
          ci++;
          if (ci === w.length) { del = true; setTimeout(type, 1400); return; }
        } else {
          el.textContent = w.slice(0, ci - 1);
          ci--;
          if (ci === 0) { del = false; wi = (wi + 1) % words.length; }
        }
        setTimeout(type, del ? 55 : 90);
      }
      type();
    })();