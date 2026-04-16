const { PrismaClient } = require("@prisma/client");
const { joinGame } = require('./services/game.service');

// בס"ד
const prisma = new PrismaClient();

async function main() {
    try {
        // התחברות למסד הנתונים
        await prisma.$connect();
        console.log("Connected to database successfully.");

        //(Waiting בסטטוס Game-ו User) יצירת נתוני דמי 
        const user = await prisma.user.create({
            data: { username: `player_${Date.now()}` } // שם ייחודי לכל הרצה
        });

        const game = await prisma.game.create({
            data: { status: 'Waiting' }
        });

        console.log(`Created dummy data: User ID ${user.id}, Game ID ${game.id}`);

        // joinGame קריאה לפונקציה 
        await joinGame(user.id, game.id);

        console.log("Success: User joined game");
    } catch (error) {
        // הדפסת השגיאה במקרה של כישלון
        console.error("Error:", error.message);
    } finally {
        // Prismaבסיום - סגירת החיבור ל
        await prisma.$disconnect()
    }
}

// הרצת הסקריפט
main();