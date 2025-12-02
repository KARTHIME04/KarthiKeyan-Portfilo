// Basic interactive behavior: typed text, reveal, skill bars, contact form, resume download, upcoming tabs interactions
(function(){
  // year
  document.getElementById('year').textContent = new Date().getFullYear();

  // typed effect
  const typedEl = document.getElementById('typed');
  const phrases = ['scalable services','reliable backends','practical systems','clean code'];
  let tIndex = 0, cChar = 0, deleting = false;
  function tick(){
    const cur = phrases[tIndex];
    if(!deleting){
      cChar++;
      typedEl.textContent = cur.slice(0,cChar);
      if(cChar === cur.length){ deleting = true; setTimeout(tick, 1000); return; }
    } else {
      cChar--;
      typedEl.textContent = cur.slice(0,cChar);
      if(cChar === 0){ deleting = false; tIndex = (tIndex+1)%phrases.length; }
    }
    setTimeout(tick, deleting ? 40 : 90);
  }
  tick();

  // reveal on scroll
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },{threshold: 0.12});
  document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

  // contact form demo behaviour
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    if(!name || !email || !message){ status.textContent = 'Please fill all fields.'; return; }
    status.textContent = 'Sending...';
    setTimeout(()=>{
      status.textContent = 'Thanks — your message was sent (demo). I will get back shortly.';
      form.reset();
    }, 900);
  });

  // resume download: link to uploaded PDF (server path)
  const resumePath = '/files/Resume%20Document.pdf'; // server should serve at this path; changed dynamically below
  const downloadBtn = document.getElementById('downloadResume');
  const resumeLink = document.getElementById('resumeLink');
  // If hosting locally, change href to point to the actual PDF file path.
  // For the exported split bundle, we'll set href to a relative path 'assets/Resume Document.pdf' if provided.
  // By default, try to use the original filename via the same-host path.
  const localPDF = 'Resume Document.pdf';
  function safeEncodePath(p){ return encodeURI(p); }
  downloadBtn.addEventListener('click', (e)=>{
    e.preventDefault();
    // attempt to download the local PDF (same directory as site). If hosting, ensure file is uploaded.
    const url = safeEncodePath(localPDF);
    const a = document.createElement('a');
    a.href = url; a.download = 'Karthikeyan-Resume.pdf';
    document.body.appendChild(a); a.click(); a.remove();
  });
  resumeLink.addEventListener('click', (e)=>{
    e.preventDefault();
    const url = safeEncodePath(localPDF);
    window.open(url, '_blank');
  });

  // upcoming tabs: when user clicks an empty slot, prompt for quick edit (client side)
  document.querySelectorAll('.upcoming-tab').forEach(tab=>{
    tab.addEventListener('click', ()=>{
      if(tab.dataset.empty === 'true'){
        const title = prompt('Enter project title (or Cancel to keep empty):');
        if(!title) return;
        const desc = prompt('Enter a short description:') || '';
        tab.dataset.empty = 'false';
        tab.classList.remove('faded');
        tab.innerHTML = '<h4>'+escapeHtml(title)+'</h4><p class="muted">'+escapeHtml(desc)+'</p>';
      }
    });
  });

  function escapeHtml(s){ return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'); }

  // mobile nav toggle
  const toggle = document.querySelector('.mobile-toggle');
  const nav = document.querySelector('.nav');
  toggle.addEventListener('click', ()=>{ nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex'; });

})();
