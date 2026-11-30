const autketgomb= document.getElementById('autketgomb');
autketgomb.addEventListener('click', () => {
    alert("hello")
})
const settingsgomb = document.getElementById('settingsgomb');
const tabla = document.getElementById('ticket');
settingsgomb.addEventListener('click', async () => {
    console.log("Get Ticket kérés")
    try {
        console.log("Get Ticket kérése");
        const response = await fetch('http://100.76.200.72:3000/getTicket', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        const ticket = await response.json();
        console.log(ticket);
        console.log(ticket[0].ar);
        const formazottDatum = new Date(ticket[0].lejarat).toLocaleDateString('hu-HU');
        tabla.innerHTML += `<ul>
                    <nev>${ticket[0].nev}</nev>
                    <leiras>${ticket[0].leiras}</leiras>
                    <button id="${ticket[0].id}">Licit</button>
                    <ar>${ticket[0].ar} Ft</ar>
                    <date>${formazottDatum}</date>
                    <helyszin>${ticket[0].helyszin}</helyszin>
                </ul>`;
    } catch (error) {
        console.error('Error fetching ticket:', error);
    }
});
const licitgomb = document.getElementById('licitgomb');
licitgomb.addEventListener('click', () => {
    alert("hellllo")
})

/*window.addEventListener('load', () => {
    console.log('Page loaded');
    const main = document.getElementById('ticket').children[0];
    main.style.display = 'none';
});*/