import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Lock, CheckCircle } from 'lucide-react';

export default function ResetPassword() {
    const { token } = useParams();
    const navigate = useNavigate();
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');

        if (password !== confirmPassword) {
            setError('As senhas não coincidem.');
            return;
        }

        setLoading(true);

        try {
            const response = await fetch('http://localhost:5000/api/auth/reset-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ token, newPassword: password }),
            });

            const data = await response.json();

            if (response.ok) {
                setMessage(data.message);
                setTimeout(() => navigate('/login'), 3000); // Redirect after 3s
            } else {
                setError(data.message || 'Erro ao redefinir senha.');
            }
        } catch (err) {
            setError('Falha na conexão com o servidor.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-8 border border-white/50">
                <div className="flex justify-center mb-6">
                    <div className="bg-teal-500 p-4 rounded-2xl shadow-lg shadow-teal-500/30">
                        {message ? <CheckCircle className="w-10 h-10 text-white" /> : <Lock className="w-10 h-10 text-white" />}
                    </div>
                </div>
                <h2 className="text-3xl font-bold text-center text-ocean-900 mb-2">Redefinir Senha</h2>
                <p className="text-center text-ocean-600 mb-8">Crie uma nova senha segura</p>

                {error && (
                    <div className="bg-coral-500/10 text-coral-500 p-4 rounded-xl mb-6 text-sm text-center font-medium border border-coral-500/20">
                        {error}
                    </div>
                )}

                {message && (
                    <div className="bg-teal-500/10 text-teal-600 p-4 rounded-xl mb-6 text-sm text-center font-medium border border-teal-500/20">
                        {message}
                    </div>
                )}

                {!message && (
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-sm font-bold text-ocean-800 mb-1">Nova Senha</label>
                            <input
                                type="password"
                                required
                                className="w-full px-4 py-3 border border-ocean-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all placeholder:text-ocean-300 bg-ocean-50/50"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-ocean-800 mb-1">Confirmar Senha</label>
                            <input
                                type="password"
                                required
                                className="w-full px-4 py-3 border border-ocean-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all placeholder:text-ocean-300 bg-ocean-50/50"
                                placeholder="••••••••"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg hover:shadow-teal-600/40 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Salvando...' : 'Salvar Nova Senha'}
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}
