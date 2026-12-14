import { userRepository } from '../repository/user_repository.js';

export const userServices = {
    getTicket: async (req, res) => {
        console.log("getTicket service");
        const ticket = await userRepository.getTicket(res);
        console.log("Ticket lekérése a service-ből:", ticket);
        const ticketPerRow = ticket.map(row => ({
            id: row.id,
            nev: row.nev,
            helyszin: row.helyszin,
            leiras: row.leiras,
            ar: row.ar,
            lejarat: row.lejarat
        }));
        console.log("Service vissza")
        return ticketPerRow;
    }
    ,registerUser: async ({ felhasznalonev, email, jelszo, rang }) => {
        if (!felhasznalonev || !email || !jelszo || !rang) {
            const err = new Error('Minden mező kitöltése kötelező!');
            err.status = 400;
            throw err;
        }

        const existing = await userRepository.findUserByEmail(email);
        if (existing) {
            const err = new Error('Ezzel az email címmel már regisztráltak!');
            err.status = 409;
            throw err;
        }

        return await userRepository.createUser(felhasznalonev, email, jelszo, rang);
    },

    loginUser: async ({ email, jelszo }) => {
        if (!email || !jelszo) {
            const err = new Error('Email és jelszó megadása kötelező!');
            err.status = 400;
            throw err;
        }

        const user = await userRepository.findUserByEmail(email);
        if (!user || user.jelszo !== jelszo) {
            const err = new Error('Hibás email vagy jelszó!');
            err.status = 401;
            throw err;
        }

        return {
            id: user.id,
            felhasznalonev: user.felhasznalonev,
            email: user.email,
            rang: user.rang
        };
    }
}
