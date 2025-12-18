const jwt = require('jsonwebtoken');

const secretKey = 'your_secret_key'; // In production, match this with authController

const auth = (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];

        if (!token) {
            return res.status(401).json({ message: 'Falha na autenticação. Por favor, faça login.' });
        }

        const decodedData = jwt.verify(token, secretKey);
        req.userId = decodedData?.id; // Attach userId to request

        next();
    } catch (error) {
        console.log(error);
        return res.status(401).json({ message: 'Token inválido ou expirado.' });
    }
};

module.exports = auth;
