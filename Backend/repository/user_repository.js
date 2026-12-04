import mysql from 'mysql2/promise';
import 'dotenv/config';

export const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME
});

export const userRepository = {
    getTicket: async () => {
        const [rows] = await db.query(`
            SELECT 
                t.id, 
                t.nev, 
                t.leiras, 
                t.ar, 
                t.lejarat, 
                t.tag, 
                t.tid, 
                h.telepules, 
                h.cím AS cim,
                CONCAT(h.telepules, ', ', h.cím) AS helyszin
            FROM Ticket t 
            INNER JOIN Helyszín h ON t.helyszin = h.id;
        `);
        return rows;
    }
};