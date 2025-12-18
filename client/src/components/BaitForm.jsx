import { useState } from 'react';
import { X, Save, ChefHat, Fish, Plus } from 'lucide-react';

export default function BaitForm({ isOpen, onClose, onSave }) {
    const [formData, setFormData] = useState({
        name: '',
        type: 'Natural',
        description: '',
        targetSpecies: '',
        image: '',
        recipe: {
            ingredients: '',
            preparation: ''
        }
    });

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();

        const newBait = {
            ...formData,
            targetSpecies: formData.targetSpecies.split(',').map(s => s.trim()).filter(s => s),
            recipe: formData.type === 'Massa' ? {
                ingredients: formData.recipe.ingredients.split('\n').filter(i => i.trim()),
                preparation: formData.recipe.preparation
            } : null
        };

        onSave(newBait);
        onClose();
        setFormData({
            name: '', type: 'Natural', description: '', targetSpecies: '', image: '',
            recipe: { ingredients: '', preparation: '' }
        });
    };

    return (
        <div className="fixed inset-0 bg-ocean-900/60 flex items-center justify-center p-4 z-[70] backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden animate-in fade-in zoom-in duration-200 flex flex-col max-h-[90vh]">

                <div className="bg-ocean-900 p-4 px-6 flex justify-between items-center text-white">
                    <h2 className="font-bold text-lg flex items-center gap-2">
                        <Plus className="w-5 h-5 text-teal-400" />
                        Nova Isca
                    </h2>
                    <button onClick={onClose} className="hover:bg-white/10 p-1 rounded-full transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 text-ocean-900">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-ocean-600 uppercase mb-1">Nome da Isca</label>
                            <input
                                required
                                type="text"
                                className="w-full bg-sand-50 border border-ocean-100 rounded-lg p-2.5 focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500 outline-none"
                                placeholder="Ex: Massa Turbinada"
                                value={formData.name}
                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-ocean-600 uppercase mb-1">Tipo</label>
                            <select
                                className="w-full bg-sand-50 border border-ocean-100 rounded-lg p-2.5 outline-none"
                                value={formData.type}
                                onChange={e => setFormData({ ...formData, type: e.target.value })}
                            >
                                <option value="Natural">Natural</option>
                                <option value="Artificial">Artificial</option>
                                <option value="Massa">Massa</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-ocean-600 uppercase mb-1">Peixes Alvo</label>
                        <div className="relative">
                            <Fish className="w-4 h-4 absolute left-3 top-3 text-ocean-400" />
                            <input
                                type="text"
                                className="w-full bg-sand-50 border border-ocean-100 rounded-lg p-2.5 pl-10 focus:ring-2 focus:ring-ocean-500 outline-none"
                                placeholder="Ex: Pacu, Tilápia, Tambaqui (separe por vírgula)"
                                value={formData.targetSpecies}
                                onChange={e => setFormData({ ...formData, targetSpecies: e.target.value })}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-ocean-600 uppercase mb-1">Descrição</label>
                        <textarea
                            rows="2"
                            className="w-full bg-sand-50 border border-ocean-100 rounded-lg p-2.5 focus:ring-2 focus:ring-ocean-500 outline-none resize-none"
                            placeholder="Descreva a isca..."
                            value={formData.description}
                            onChange={e => setFormData({ ...formData, description: e.target.value })}
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-ocean-600 uppercase mb-1">URL da Imagem (Opcional)</label>
                        <input
                            type="url"
                            className="w-full bg-sand-50 border border-ocean-100 rounded-lg p-2.5 outline-none"
                            placeholder="https://..."
                            value={formData.image}
                            onChange={e => setFormData({ ...formData, image: e.target.value })}
                        />
                    </div>

                    {/* Campos Específicos para Massa */}
                    {formData.type === 'Massa' && (
                        <div className="bg-orange-50 p-4 rounded-xl border border-orange-100 space-y-3 animate-in fade-in slide-in-from-top-2">
                            <div className="flex items-center gap-2 text-orange-700 font-bold text-sm border-b border-orange-200 pb-2">
                                <ChefHat className="w-4 h-4" />
                                Receita da Massa
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-orange-800 mb-1">Ingredientes</label>
                                <textarea
                                    rows="3"
                                    className="w-full bg-white border border-orange-200 rounded-lg p-2.5 focus:ring-2 focus:ring-orange-400 outline-none text-sm"
                                    placeholder="Liste os ingredientes (um por linha ou vírgula)..."
                                    value={formData.recipe.ingredients}
                                    onChange={e => setFormData({
                                        ...formData,
                                        recipe: { ...formData.recipe, ingredients: e.target.value }
                                    })}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-orange-800 mb-1">Modo de Preparo</label>
                                <textarea
                                    rows="3"
                                    className="w-full bg-white border border-orange-200 rounded-lg p-2.5 focus:ring-2 focus:ring-orange-400 outline-none text-sm"
                                    placeholder="Explique como fazer..."
                                    value={formData.recipe.preparation}
                                    onChange={e => setFormData({
                                        ...formData,
                                        recipe: { ...formData.recipe, preparation: e.target.value }
                                    })}
                                />
                            </div>
                        </div>
                    )}

                    <button
                        type="submit"
                        className="w-full bg-ocean-600 hover:bg-ocean-700 text-white font-bold py-3 rounded-xl shadow-lg hover:shadow-ocean-600/30 transition-all flex items-center justify-center gap-2 mt-2"
                    >
                        <Save className="w-5 h-5" />
                        Salvar Isca
                    </button>
                </form>
            </div>
        </div>
    );
}
