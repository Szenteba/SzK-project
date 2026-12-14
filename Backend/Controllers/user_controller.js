import { userServices } from '../Services/user_services.js';

export const userController = {
    getTicket: async (req, res) => {
        try {
            console.log("getTicket controller");
            const tickets = await userServices.getTicket();
            return res.json(tickets);
        } catch (error) {
            console.error("Error fetching ticket:", error);
            return res.status(500).json({ error: 'Internal Server Error Controller' });
        }
    },
    register: async (req, res) => {
        try {
            const user = await userServices.registerUser(req.body);
            res.status(201).json({ message: 'Sikeres regisztráció!', user });
        } catch (err) {
            res.status(err.status || 500).json({ message: err.message });
        }
    },

    login: async (req, res) => {
        try {
            const user = await userServices.loginUser(req.body);
            res.status(200).json({ message: 'Sikeres bejelentkezés!', user });
        } catch (err) {
            res.status(err.status || 500).json({ message: err.message });
        }
    }
};