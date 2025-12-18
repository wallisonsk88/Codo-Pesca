import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus } from 'lucide-react';

export default function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [avatar, setAvatar] = useState(''); // New state
    const { register } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        const res = await register(name, email, password, avatar);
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
                    <div className="bg-teal-500 p-4 rounded-2xl shadow-lg shadow-teal-500/30">
                        <UserPlus className="w-10 h-10 text-white" />
                    </div>
                </div>
                <h2 className="text-3xl font-bold text-center text-ocean-900 mb-2">Criar nova conta</h2>
                <p className="text-center text-ocean-600 mb-8">Junte-se à nossa comunidade de pescaria</p>

                {error && (
                    <div className="bg-coral-500/10 text-coral-500 p-4 rounded-xl mb-6 text-sm text-center font-medium border border-coral-500/20">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-sm font-bold text-ocean-800 mb-1">Nome</label>
                        <input
                            type="text"
                            required
                            className="w-full px-4 py-3 border border-ocean-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all placeholder:text-ocean-300 bg-ocean-50/50"
                            placeholder="Seu nome"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-ocean-800 mb-1">Email</label>
                        <input
                            type="email"
                            required
                            className="w-full px-4 py-3 border border-ocean-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all placeholder:text-ocean-300 bg-ocean-50/50"
                            placeholder="seu@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-ocean-800 mb-1">Foto de Perfil</label>
                        <div className="flex items-center gap-4">
                            <div className="shrink-0">
                                {avatar ? (
                                    <img
                                        src={avatar}
                                        alt="Preview"
                                        className="h-16 w-16 object-cover rounded-full border-2 border-teal-500 shadow-sm"
                                    />
                                ) : (
                                    <div className="h-16 w-16 rounded-full bg-ocean-100 flex items-center justify-center border-2 border-dashed border-ocean-300">
                                        <UserPlus className="w-8 h-8 text-ocean-400" />
                                    </div>
                                )}
                            </div>
                            <label className="block w-full">
                                <span className="sr-only">Escolher foto de perfil</span>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => {
                                        const file = e.target.files[0];
                                        if (file) {
                                            const reader = new FileReader();
                                            reader.onloadend = () => {
                                                setAvatar(reader.result);
                                            };
                                            reader.readAsDataURL(file);
                                        }
                                    }}
                                    className="block w-full text-sm text-ocean-600
                                      file:mr-4 file:py-2 file:px-4
                                      file:rounded-full file:border-0
                                      file:text-sm file:font-semibold
                                      file:bg-teal-50 file:text-teal-700
                                      hover:file:bg-teal-100 cursor-pointer"
                                />
                            </label>
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-ocean-800 mb-1">Senha</label>
                        <input
                            type="password"
                            required
                            className="w-full px-4 py-3 border border-ocean-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all placeholder:text-ocean-300 bg-ocean-50/50"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg hover:shadow-teal-600/40 transform hover:-translate-y-0.5"
                    >
                        Cadastrar
                    </button>
                </form>

                <p className="mt-8 text-center text-sm text-ocean-600">
                    Já tem uma conta?{' '}
                    <Link to="/login" className="text-teal-600 hover:text-teal-800 font-bold underline decoration-2 decoration-transparent hover:decoration-teal-600 transition-all">
                        Entrar
                    </Link>
                </p>
            </div>
        </div>
    );
}
