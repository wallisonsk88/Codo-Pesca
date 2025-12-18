import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft } from 'lucide-react';

export default function ForgotPassword() {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');
        setLoading(true);

        try {
            const response = await fetch('http://localhost:5000/api/auth/forgot-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email }),
            });

            const data = await response.json();

            if (response.ok) {
                setMessage(data.message);
            } else {
                setError(data.message || 'Erro ao enviar email.');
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
                    <div className="bg-ocean-600 p-4 rounded-2xl shadow-lg shadow-ocean-600/30">
                        <Mail className="w-10 h-10 text-white" />
                    </div>
                </div>
                <h2 className="text-3xl font-bold text-center text-ocean-900 mb-2">Recuperar Senha</h2>
                <p className="text-center text-ocean-600 mb-8">Digite seu email de cadastro</p>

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

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-sm font-bold text-ocean-800 mb-1">Email</label>
                        <input
                            type="email"
                            required
                            className="w-full px-4 py-3 border border-ocean-200 rounded-xl focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500 outline-none transition-all placeholder:text-ocean-300 bg-ocean-50/50"
                            placeholder="seu@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-ocean-600 hover:bg-ocean-700 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg hover:shadow-ocean-600/40 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Enviando...' : 'Enviar Link de Recuperação'}
                    </button>
                </form>

                <div className="mt-8 text-center">
                    <Link to="/login" className="inline-flex items-center text-ocean-600 hover:text-ocean-800 font-medium transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Voltar para o login
                    </Link>
                </div>
            </div>
        </div>
    );
}
