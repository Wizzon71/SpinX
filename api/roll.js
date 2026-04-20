export default function handler(req, res) {
    const roll = Math.floor(Math.random() * 100) + 1;
    const isWin = roll > 70; // 30% шанс на победу

    res.status(200).json({
        isWin: isWin,
        roll: roll,
        message: isWin ? "Вы сорвали куш! 💎" : "Повезет в следующий раз 💀"
    });
}
