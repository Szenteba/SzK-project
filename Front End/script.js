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

loadTickets(tabla, API_URL);

