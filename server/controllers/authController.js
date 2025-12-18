const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const secretKey = 'your_secret_key'; // In production, move to .env

exports.register = async (req, res) => {
    const { name, email, password, avatar } = req.body;

    try {
        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ message: 'Este usuário já existe.' });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const newUser = await User.create({
            username: name,
            email: email,
            password: hashedPassword,
            avatar: avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop'
        });

        const token = jwt.sign({ email: newUser.username, id: newUser.id }, secretKey, { expiresIn: '1h' });

        res.status(201).json({ result: newUser, token });
    } catch (error) {
        res.status(500).json({ message: 'Algo deu errado no servidor.' });
        console.log(error);
    }
};

exports.login = async (req, res) => {
    const { email, password } = req.body;

    try {
        // We are using 'username' field for email in this simple setup or need to adjust model.
        // Let's assume frontend sends email but we treat it as username for now or adjust model to have email.

        const existingUser = await User.findOne({ where: { email: email } });

        if (!existingUser) {
            return res.status(404).json({ message: 'Usuário não encontrado.' });
        }

        const isPasswordCorrect = await bcrypt.compare(password, existingUser.password);
        if (!isPasswordCorrect) {
            return res.status(400).json({ message: 'Credenciais inválidas.' });
        }

        const token = jwt.sign({ email: existingUser.username, id: existingUser.id }, secretKey, { expiresIn: '1h' });

        res.status(200).json({ result: existingUser, token });
    } catch (error) {
        res.status(500).json({ message: 'Algo deu errado no servidor.' });
        console.error(error);
    }
};

const crypto = require('crypto');
const { Op } = require('sequelize');

exports.forgotPassword = async (req, res) => {
    const { email } = req.body;
    try {
        const user = await User.findOne({ where: { email } });
        if (!user) {
            return res.status(404).json({ message: 'Usuário não encontrado com este email.' });
        }

        // Generate Token
        const token = crypto.randomBytes(20).toString('hex');
        const expires = Date.now() + 3600000; // 1 Hour

        user.resetPasswordToken = token;
        user.resetPasswordExpires = expires;
        await user.save();

        // MOCK EMAIL SENDING (Log to console)
        const resetLink = `http://localhost:5173/reset-password/${token}`;
        console.log('--- EMAIL DE RECUPERAÇÃO (SIMULADO) ---');
        console.log(`Para: ${email}`);
        console.log(`Link: ${resetLink}`);
        console.log('---------------------------------------');

        res.status(200).json({ message: 'Link de recuperação enviado (verifique o console/email).' });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erro ao processar recuperação.' });
    }
};

exports.resetPassword = async (req, res) => {
    const { token, newPassword } = req.body;
    try {
        const user = await User.findOne({
            where: {
                resetPasswordToken: token,
                resetPasswordExpires: { [Op.gt]: Date.now() } // Expires > Now
            }
        });

        if (!user) {
            return res.status(400).json({ message: 'Token inválido ou expirado.' });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 12);

        user.password = hashedPassword;
        user.resetPasswordToken = null;
        user.resetPasswordExpires = null;
        await user.save();

        res.status(200).json({ message: 'Senha alterada com sucesso! Faça login.' });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erro ao redefinir a senha.' });
    }
};

exports.updateProfile = async (req, res) => {
    const { id, name, avatar } = req.body;
    try {
        const user = await User.findByPk(id);
        if (!user) {
            return res.status(404).json({ message: 'Usuário não encontrado.' });
        }

        if (name) user.username = name;
        if (avatar) user.avatar = avatar;

        await user.save();

        res.status(200).json({
            success: true,
            message: 'Perfil atualizado com sucesso!',
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                avatar: user.avatar,
                role: user.role
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erro ao atualizar perfil.' });
    }
};
