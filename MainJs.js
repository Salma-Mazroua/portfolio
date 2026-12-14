
  /* === CURSOR === */
  // Custom cursor disabled; use default browser cursor shape.

  /* === TYPING === */
  const phrases = [   
    'full-stack .NET apps 🚀',
    'ERP & business systems 📊',
    'REST APIs ⚙️',
    'Blazor UIs ✨',
    'IoT solutions 📡',
  ];
  let pi = 0, ci = 0, deleting = false;
  const typedEl = document.getElementById('typed');

  function type() {
    const phrase = phrases[pi];
    if (!deleting) {
      typedEl.textContent = phrase.slice(0, ++ci);
      if (ci === phrase.length) { deleting = true; setTimeout(type, 1800); return; }
    } else {
      typedEl.textContent = phrase.slice(0, --ci);
      if (ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; setTimeout(type, 300); return; }
    }
    setTimeout(type, deleting ? 45 : 80);
  }
  type();

  /* === SCROLL ANIMATIONS === */
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.fade-in, .tl-item, .cert-card').forEach(el => obs.observe(el));

  /* === CONTACT FORM === */
  function handleContactSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim() || 'New message from portfolio site';
    const message = form.message.value.trim();
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const mailto = `mailto:salmahusseinn746@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    const msg = document.getElementById('form-msg');
    msg.style.display = 'block';
    form.reset();
    window.location.href = mailto;
  }

