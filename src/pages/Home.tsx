import { useNavigate } from 'react-router-dom';
import { Mic, Video, HeartPulse, PawPrint, User, Home as HomeIcon, Clock, Database } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();

  const features = [
    {
      icon: Mic,
      title: '叫声识别',
      desc: '分析宠物叫声',
      color: 'primary-orange',
      bgColor: 'bg-primary-orange/10',
      path: '/recognize',
    },
    {
      icon: Video,
      title: '动作分析',
      desc: '解读肢体语言',
      color: 'primary-green',
      bgColor: 'bg-primary-green/10',
      path: '/recognize',
    },
    {
      icon: HeartPulse,
      title: '情绪解读',
      desc: '感知宠物心情',
      color: 'secondary-pink',
      bgColor: 'bg-secondary-pink/10',
      path: '/recognize',
    },
  ];

  const pets = [
    {
      id: '1',
      name: '旺财',
      type: 'dog',
      avatar: '🐕',
      healthScore: 92,
      mood: '开心',
      moodColor: 'text-green-500',
    },
    {
      id: '2',
      name: '咪咪',
      type: 'cat',
      avatar: '🐱',
      healthScore: 88,
      mood: '慵懒',
      moodColor: 'text-blue-500',
    },
  ];

  const bottomNavItems = [
    { icon: HomeIcon, label: '首页', path: '/home', active: true },
    { icon: Clock, label: '历史', path: '/history', active: false },
    { icon: PawPrint, label: '宠物', path: '/pets', active: false },
    { icon: User, label: '我的', path: '/profile', active: false },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* 顶部导航栏 */}
      <div className="bg-gradient-to-r from-primary-orange to-primary-green text-white px-4 py-6 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <PawPrint className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold">人宠AI对话系统</h1>
                <p className="text-white/80 text-sm">让陪伴不再有距离</p>
              </div>
            </div>
            <button
              onClick={() => navigate('/profile')}
              className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              <User className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6">
        {/* 欢迎卡片 */}
        <div className="bg-gradient-to-r from-secondary-blue/10 to-primary-green/10 rounded-2xl p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-2">欢迎回来！👋</h2>
          <p className="text-gray-600">今天想和您的毛孩子聊聊什么？点击下方功能开始AI识别吧</p>
        </div>

        {/* 功能入口区 */}
        <h3 className="text-lg font-bold text-gray-800 mb-4">核心功能</h3>
        <div className="grid grid-cols-3 gap-4 mb-8">
          {features.map((feature, index) => (
            <button
              key={index}
              onClick={() => navigate(feature.path)}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl hover:-translate-y-1 transition-all group"
            >
              <div className={`w-14 h-14 ${feature.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className={`w-7 h-7 text-${feature.color}`} />
              </div>
              <h4 className="font-bold text-gray-800 text-center">{feature.title}</h4>
              <p className="text-xs text-gray-500 text-center mt-1">{feature.desc}</p>
            </button>
          ))}
        </div>

        {/* 快捷操作悬浮按钮 */}
        <div className="fixed right-6 bottom-28 flex flex-col gap-3">
          <button
            onClick={() => navigate('/recognize')}
            className="w-14 h-14 bg-primary-orange rounded-full shadow-lg flex items-center justify-center text-white hover:scale-110 transition-transform"
          >
            <Mic className="w-6 h-6" />
          </button>
          <button
            onClick={() => navigate('/recognize')}
            className="w-14 h-14 bg-primary-green rounded-full shadow-lg flex items-center justify-center text-white hover:scale-110 transition-transform"
          >
            <Video className="w-6 h-6" />
          </button>
        </div>

        {/* 宠物状态卡片 */}
        <h3 className="text-lg font-bold text-gray-800 mb-4">我的毛孩子</h3>
        <div className="grid gap-4">
          {pets.map((pet) => (
            <div
              key={pet.id}
              onClick={() => navigate('/pets')}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-orange/20 to-primary-green/20 rounded-2xl flex items-center justify-center text-3xl">
                  {pet.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-gray-800 text-lg">{pet.name}</h4>
                    <span className={`px-3 py-1 bg-gray-100 rounded-full text-sm ${pet.moodColor}`}>
                      {pet.mood}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center gap-4">
                    <div>
                      <span className="text-xs text-gray-500">今日健康指数</span>
                      <p className="font-bold text-primary-green">{pet.healthScore}分</p>
                    </div>
                    <div className="flex-1">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-primary-orange to-primary-green h-2 rounded-full"
                          style={{ width: `${pet.healthScore}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 底部导航栏 */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 py-3 z-40">
        <div className="max-w-4xl mx-auto flex justify-around">
          {bottomNavItems.map((item, index) => (
            <button
              key={index}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center gap-1 px-6 py-1 rounded-xl transition-colors ${
                item.active ? 'text-primary-orange' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <item.icon className="w-6 h-6" />
              <span className="text-xs">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}