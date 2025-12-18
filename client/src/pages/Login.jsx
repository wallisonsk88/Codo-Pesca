import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Fish } from 'lucide-react';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        const res = await login(email, password);
        if (res.success) {
            navigate('/dashboard');
        } else {
            setError(res.message);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-8 border border-white/50">
                <div className="flex justify-center mb-6">
                    <div className="bg-ocean-600 p-4 rounded-2xl shadow-lg shadow-ocean-600/30">
                        <Fish className="w-10 h-10 text-white" />
                    </div>
                </div>
                <h2 className="text-3xl font-bold text-center text-ocean-900 mb-2">Bem-vindo de volta</h2>
                <p className="text-center text-ocean-600 mb-8">Prepare suas iscas e faça login</p>

                {error && (
                    <div className="bg-coral-500/10 text-coral-500 p-4 rounded-xl mb-6 text-sm text-center font-medium border border-coral-500/20">
                        {error}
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
                    <div>
                        <label className="block text-sm font-bold text-ocean-800 mb-1">Senha</label>
                        <input
                            type="password"
                            required
                            className="w-full px-4 py-3 border border-ocean-200 rounded-xl focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500 outline-none transition-all placeholder:text-ocean-300 bg-ocean-50/50"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <div className="flex justify-end mt-1">
                            <Link to="/forgot-password" className="text-xs text-ocean-600 hover:text-ocean-800 hover:underline">
                                Esqueceu sua senha?
                            </Link>
                        </div>
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-ocean-600 hover:bg-ocean-700 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg hover:shadow-ocean-600/40 transform hover:-translate-y-0.5"
                    >
                        Entrar
                    </button>
                </form>

                <p className="mt-8 text-center text-sm text-ocean-600">
                    Não tem uma conta?{' '}
                    <Link to="/register" className="text-ocean-800 hover:text-ocean-900 font-bold underline decoration-2 decoration-transparent hover:decoration-ocean-800 transition-all">
                        Criar conta
                    </Link>
                </p>
            </div>
        </div>
    );
}
