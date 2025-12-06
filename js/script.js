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