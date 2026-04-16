// בס"ד
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

/**
 * פונקציה לרישום משתמש למשחק
 * @param {number} userId - מזהה המשתמש
 * @param {number} gameId - מזהה המשחק
 */
async function joinGame(userId, gameId) {

    // בדיקה האם המשחק קיים
    const game = await prisma.game.findUnique({
        where: { id: gameId }
    })
    if (!game) {
        throw new Error("Game not found");
    }

    // Waiting אימות שהסטטוס הוא 
    if (game.status !== 'Waiting') {
        const message = game.status === 'Live'
            ? "Join failed: The game has already started."
            // (למשל אם נוסיף סטטוסים בעתיד) Waiting הגנה כללית - אם הסטטוס הוא לא 
            : `Join failed: Cannot join a game in status: ${game.status}`;

        throw new Error(message);
    }

    // בדיקה האם המשתמש כבר רשום למשחק זה
    const existingParticipant = await prisma.gameParticipant.findUnique({
        where: {
            userId_gameId: {
                userId: userId,
                gameId: gameId
            }
        }
    });

    if (existingParticipant) {
        throw new Error("User is already registered for this game");
    }

    // Player רישום המשתמש כמשתתף בתפקיד 
    const newParticipant = await prisma.gameParticipant.create({
        data: {
            userId: userId,
            gameId: gameId,
            role: 'Player'
        }
    });

    return newParticipant;
};

// ייצוא הפונקציה
module.exports= {
    joinGame
};
