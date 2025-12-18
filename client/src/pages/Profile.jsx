import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Save, Camera } from 'lucide-react';

export default function Profile() {
    const { user, updateUser } = useAuth();
    const [name, setName] = useState(user?.username || '');
    const [avatar, setAvatar] = useState(user?.avatar || '');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (user) {
            setName(user.username);
            setAvatar(user.avatar);
        }
    }, [user]);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setAvatar(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');
        setLoading(true);

        const res = await updateUser(user.id, name, avatar);

        setLoading(false);
        if (res.success) {
            setMessage('Perfil atualizado com sucesso!');
        } else {
            setError(res.message);
        }
    };

    return (
        <div className="p-6 md:ml-64 bg-sand-50/50 min-h-screen">
            <div className="max-w-2xl mx-auto">
                <h1 className="text-3xl font-black text-ocean-900 mb-8 flex items-center gap-3">
                    <User className="w-8 h-8 text-teal-600" />
                    Meu Perfil
                </h1>

                <div className="bg-white rounded-3xl shadow-lg shadow-ocean-900/5 p-8 border border-ocean-100">

                    {message && (
                        <div className="mb-6 p-4 bg-teal-50 text-teal-700 rounded-xl border border-teal-200">
                            {message}
                        </div>
                    )}

                    {error && (
                        <div className="mb-6 p-4 bg-coral-50 text-coral-600 rounded-xl border border-coral-200">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-8">

                        {/* Avatar Section */}
                        <div className="flex flex-col items-center justify-center gap-4">
                            <div className="relative group">
                                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-ocean-200 shadow-md">
                                    <img
                                        src={avatar || 'https://via.placeholder.com/150'}
                                        alt="Avatar"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <label className="absolute bottom-0 right-0 bg-teal-500 text-white p-2 rounded-full shadow-lg cursor-pointer hover:bg-teal-400 transition-colors">
                                    <Camera className="w-5 h-5" />
                                    <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                                </label>
                            </div>
                            <p className="text-sm text-ocean-400">Clique na câmera para alterar sua foto</p>
                        </div>

                        {/* Fields */}
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-ocean-700 mb-1">Nome de Exibição</label>
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-ocean-400" />
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="w-full pl-10 pr-4 py-3 border border-ocean-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-ocean-700 mb-1">Email</label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-ocean-400" />
                                    <input
                                        type="email"
                                        value={user?.email || ''}
                                        disabled
                                        className="w-full pl-10 pr-4 py-3 border border-ocean-200 rounded-xl bg-ocean-50 text-ocean-400 cursor-not-allowed"
                                        title="Email cannot be changed"
                                    />
                                </div>
                                <p className="text-xs text-ocean-400 mt-1 ml-1">O email não pode ser alterado.</p>
                            </div>
                        </div>

                        {/* Submit */}
                        <div className="pt-4">
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-ocean-900 text-white font-bold py-4 rounded-xl shadow-lg hover:bg-ocean-800 transition-all flex items-center justify-center gap-2 disabled:opacity-70"
                            >
                                <Save className="w-5 h-5" />
                                {loading ? 'Salvando...' : 'Salvar Alterações'}
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
}
