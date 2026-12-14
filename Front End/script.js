const autketgomb = document.getElementById('autketgomb');
const settingsgomb = document.getElementById('settingsgomb');
const licitgomb = document.getElementById('licitgomb');
const tabla = document.getElementById('ticket');
const { loadTickets } = await import('./load.js');

const API_URL = 'http://100.76.200.72:8443/proxy/3000/getTicket';

autketgomb?.addEventListener('click', () => {
    alert('hello');
});

settingsgomb?.addEventListener('click', () => {
    loadTickets(tabla, API_URL);
});

licitgomb?.addEventListener('click', () => {
    alert('hellllo');
});

const registerForm = document.getElementById('registerForm');
registerForm?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const payload = {
        felhasznalonev: document.getElementById('regUsername').value.trim(),
        email: document.getElementById('regEmail').value.trim(),
        jelszo: document.getElementById('regPassword').value
    };

    try {
        const res = await fetch(`${BASE_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const data = await res.json();
        alert(data.message);
    } catch (err) {
        alert('Hálózati hiba a regisztráció során.');
    }
});

const loginForm = document.getElementById('loginForm');
loginForm?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const payload = {
        email: document.getElementById('loginEmail').value.trim(),
        jelszo: document.getElementById('loginPassword').value
    };

    try {
        const res = await fetch(`${BASE_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const data = await res.json();
        if (res.ok) {
            localStorage.setItem('autket_user', JSON.stringify(data.user));
        }
        alert(data.message);
    } catch (err) {
        alert('Hálózati hiba a bejelentkezés során.');
    }
});

loadTickets(tabla, API_URL);

