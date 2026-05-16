import { useState } from 'react';
import { Plus, PawPrint, Edit, Trash2, Brain, Settings } from 'lucide-react';

interface Pet {
  id: string;
  name: string;
  type: string;
  breed: string;
  age: number;
  avatar: string;
  modelAccuracy: number;
}

const initialPets: Pet[] = [
  {
    id: '1',
    name: '旺财',
    type: 'dog',
    breed: '金毛寻回犬',
    age: 3,
    avatar: '🐕',
    modelAccuracy: 94,
  },
  {
    id: '2',
    name: '咪咪',
    type: 'cat',
    breed: '英国短毛猫',
    age: 2,
    avatar: '🐱',
    modelAccuracy: 89,
  },
];

export default function Pets() {
  const [pets, setPets] = useState<Pet[]>(initialPets);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newPet, setNewPet] = useState({
    name: '',
    type: 'dog',
    breed: '',
    age: 1,
  });

  const addPet = () => {
    if (newPet.name && newPet.breed) {
      setPets([...pets, {
        id: Date.now().toString(),
        ...newPet,
        avatar: newPet.type === 'dog' ? '🐕' : '🐱',
        modelAccuracy: 85,
      }]);
      setShowAddModal(false);
      setNewPet({ name: '', type: 'dog', breed: '', age: 1 });
    }
  };

  const deletePet = (id: string) => {
    setPets(pets.filter(pet => pet.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-primary-orange to-primary-green text-white py-6 px-4">
        <h1 className="text-2xl font-bold text-center">我的宠物</h1>
        <p className="text-center text-white/80 mt-1">管理您的毛孩子，定制专属AI模型</p>
      </div>

      <div className="max-w-4xl mx-auto p-6">
        {/* 添加宠物按钮 */}
        <button
          onClick={() => setShowAddModal(true)}
          className="w-full mb-6 py-4 border-2 border-dashed border-primary-orange/50 rounded-2xl flex items-center justify-center gap-2 hover:bg-primary-orange/5 transition-colors"
        >
          <Plus className="w-6 h-6 text-primary-orange" />
          <span className="font-medium text-primary-orange">添加新宠物</span>
        </button>

        {/* 宠物列表 */}
        <div className="grid gap-6">
          {pets.map((pet) => (
            <div key={pet.id} className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary-orange/20 to-primary-green/20 rounded-2xl flex items-center justify-center text-4xl">
                    {pet.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-gray-800">{pet.name}</h3>
                      <div className="flex gap-2">
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                          <Edit className="w-4 h-4 text-gray-500" />
                        </button>
                        <button
                          onClick={() => deletePet(pet.id)}
                          className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </button>
                      </div>
                    </div>
                    <div className="mt-2 grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">品种</span>
                        <p className="text-gray-800">{pet.breed}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">年龄</span>
                        <p className="text-gray-800">{pet.age}岁</p>
                      </div>
                      <div>
                        <span className="text-gray-500">类型</span>
                        <p className="text-gray-800">{pet.type === 'dog' ? '狗狗' : '猫猫'}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* AI模型状态 */}
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Brain className="w-5 h-5 text-secondary-blue" />
                      <span className="font-medium text-gray-800">专属AI模型精度</span>
                    </div>
                    <span className="text-lg font-bold text-primary-green">{pet.modelAccuracy}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-primary-orange to-primary-green h-2 rounded-full transition-all duration-500"
                      style={{ width: `${pet.modelAccuracy}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">持续为您的宠物训练专属识别模型，识别精度会不断提升</p>
                </div>

                {/* 个性化训练按钮 */}
                <button className="w-full mt-4 py-3 border border-gray-200 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors">
                  <Settings className="w-4 h-4 text-gray-600" />
                  <span className="text-gray-700">模型校准训练</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 添加宠物弹窗 */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-800">添加新宠物</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">宠物名称</label>
                <input
                  type="text"
                  value={newPet.name}
                  onChange={(e) => setNewPet({ ...newPet, name: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-orange focus:border-transparent outline-none"
                  placeholder="给您的宠物起个名字"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">宠物类型</label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => setNewPet({ ...newPet, type: 'dog' })}
                    className={`py-3 rounded-xl border-2 transition-all flex items-center justify-center gap-2 ${
                      newPet.type === 'dog'
                        ? 'border-primary-orange bg-primary-orange/5'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <span className="text-2xl">🐕</span>
                    <span>狗狗</span>
                  </button>
                  <button
                    onClick={() => setNewPet({ ...newPet, type: 'cat' })}
                    className={`py-3 rounded-xl border-2 transition-all flex items-center justify-center gap-2 ${
                      newPet.type === 'cat'
                        ? 'border-primary-orange bg-primary-orange/5'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <span className="text-2xl">🐱</span>
                    <span>猫猫</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">品种</label>
                <input
                  type="text"
                  value={newPet.breed}
                  onChange={(e) => setNewPet({ ...newPet, breed: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-orange focus:border-transparent outline-none"
                  placeholder="如：金毛寻回犬"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">年龄（岁）</label>
                <input
                  type="number"
                  min="0"
                  max="30"
                  value={newPet.age}
                  onChange={(e) => setNewPet({ ...newPet, age: parseInt(e.target.value) || 0 })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-orange focus:border-transparent outline-none"
                />
              </div>

              <button
                onClick={addPet}
                className="w-full py-3 bg-gradient-to-r from-primary-orange to-primary-green text-white rounded-xl font-medium hover:shadow-lg transition-all"
              >
                添加宠物
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}