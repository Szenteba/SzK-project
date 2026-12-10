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
    }
};