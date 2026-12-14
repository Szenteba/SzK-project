const loadTickets = async (tabla, API_URL) => {
    if (!tabla) return;
    console.log('Get Ticket kérése');
    console.log("API_URL:", API_URL);
    try {
        const response = await fetch(API_URL, {
            method: 'GET',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        const ticket = await response.json();
        if (!Array.isArray(ticket) || ticket.length === 0) return;

        const formazottDatum = new Date(ticket[0].lejarat).toLocaleDateString('hu-HU');
        tabla.innerHTML += `
            <li>
                <ul>${ticket[0].nev}</li>
                <ul>${ticket[0].leiras}</li>
                <ul><button id="${ticket[0].id}">Licit</button></li>
                <ul>${ticket[0].ar} Ft</li>
                <ul>${formazottDatum}</li>
                <ul>${ticket[0].helyszin}</li>
            </li>`;
    } catch (error) {
        console.error('Error fetching ticket:', error);
    }
};

export { loadTickets };