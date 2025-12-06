// Use a styled custom modal instead of the native prompt so it can be themed
document.addEventListener('DOMContentLoaded', () => {
    showWelcomeModal();
});

function showWelcomeModal(){
    const modal = document.getElementById('custom-prompt');
    if(!modal) return;
    const input = document.getElementById('custom-prompt-input');
    const submitBtn = document.getElementById('custom-prompt-submit');
    const cancelBtn = document.getElementById('custom-prompt-cancel');

    function open(){
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        // small delay to allow transition
        setTimeout(() => input.focus(), 120);
    }

    function close(){
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
    }

    function applyName(name){
        const clean = (name && name.trim()) ? name.trim() : 'Guest';
        document.getElementById('welcome-speech').textContent = `Hello, ${clean} ! Welcome to Our Website.`;
    }

    submitBtn.addEventListener('click', () => {
        applyName(input.value);
        close();
    });

    cancelBtn.addEventListener('click', () => {
        applyName('Guest');
        close();
    });

    // keyboard support inside modal
    modal.addEventListener('keydown', (e) => {
        if(e.key === 'Enter'){
            applyName(input.value);
            close();
        } else if(e.key === 'Escape'){
            applyName('Guest');
            close();
        }
    });

    // open on load
    open();
}

// Toggle menu untuk mobile
        function toggleMenu() {
            const navLinks = document.querySelector('.nav-links');
            const hamburger = document.querySelector('.hamburger');
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        }

        // Smooth scroll untuk anchor links — offset oleh header fixed
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const href = this.getAttribute('href');
                const target = document.querySelector(href);
                if (!target) return;
                e.preventDefault();

                // hitung offset dari header fixed
                const header = document.querySelector('header');
                const headerHeight = header ? header.getBoundingClientRect().height : 0;

                // posisi tujuan relatif terhadap dokumen, dikurangi header height
                const targetY = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 8; // 8px gap

                window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });

                // Tutup menu mobile setelah klik
                const navLinks = document.querySelector('.nav-links');
                const hamburger = document.querySelector('.hamburger');
                if (navLinks) navLinks.classList.remove('active');
                if (hamburger) hamburger.classList.remove('active');
            });
        });

        // Validasi form sederhana
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            const resultEl = document.getElementById('submission-result');
            
            if (name && email && message) {
                // show styled modal alert instead of native alert
                showModal('Thank you, ' + name + '! Your message has been sent. We will get back to you soon.', 'Message sent');

                // Display submitted values in the page
                const time = new Date().toLocaleString();
                resultEl.innerHTML = `
                    <div class="result-card">
                        <h3>Message sent</h3>
                        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
                        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
                        <p><strong>Message:</strong></p>
                        <div class="result-message">${escapeHtml(message).replace(/\n/g, '<br>')}</div>
                        <p class="result-time">Sent: ${time}</p>
                    </div>
                `;

                // clear the form
                this.reset();
            } else {
                showModal('Please fill in all fields.', 'Incomplete form');
            }
        });

        // Simple HTML escape to avoid injecting markup
        function escapeHtml(str){
            if(!str) return '';
            return String(str)
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;');
        }

        // Show a centered modal for important alerts
        function showModal(message, title = 'Notice'){
            const modal = document.getElementById('custom-alert');
            const body = document.getElementById('custom-alert-body');
            const titleEl = document.getElementById('custom-alert-title');
            const ok = document.getElementById('custom-alert-ok');
            if(!modal || !body || !ok) return;

            titleEl.textContent = title;
            body.innerHTML = escapeHtml(message).replace(/\n/g, '<br>');

            function close(){
                modal.classList.remove('open');
                modal.setAttribute('aria-hidden','true');
                ok.removeEventListener('click', onOk);
                modal.removeEventListener('keydown', onKey);
            }

            function onOk(){ close(); }
            function onKey(e){ if(e.key === 'Escape') close(); if(e.key === 'Enter') close(); }

            ok.addEventListener('click', onOk);
            modal.addEventListener('keydown', onKey);

            modal.classList.add('open');
            modal.setAttribute('aria-hidden','false');
            // focus the OK button for keyboard users
            setTimeout(()=> ok.focus(), 100);
        }