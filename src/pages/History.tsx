import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Calendar, Filter, Search, Star, Clock, Video, Mic } from 'lucide-react';

const trendData = [
  { name: '周一', emotion: 85 },
  { name: '周二', emotion: 80 },
  { name: '周三', emotion: 90 },
  { name: '周四', emotion: 88 },
  { name: '周五', emotion: 92 },
  { name: '周六', emotion: 85 },
  { name: '周日', emotion: 88 },
];

const historyRecords = [
  {
    id: '1',
    petName: '旺财',
    petType: 'dog',
    type: 'audio',
    emotion: '开心',
    emotionColor: 'green',
    date: '2024-01-15 14:30',
    meaning: '狗狗发出高兴的吠叫，想要玩耍',
    isFavorite: true,
  },
  {
    id: '2',
    petName: '咪咪',
    petType: 'cat',
    type: 'video',
    emotion: '慵懒',
    emotionColor: 'blue',
    date: '2024-01-15 10:20',
    meaning: '猫咪在阳光下伸展身体，享受悠闲时光',
    isFavorite: false,
  },
  {
    id: '3',
    petName: '旺财',
    petType: 'dog',
    type: 'audio',
    emotion: '焦虑',
    emotionColor: 'yellow',
    date: '2024-01-14 18:45',
    meaning: '狗狗发出急促的叫声，可能有些焦虑',
    isFavorite: false,
  },
  {
    id: '4',
    petName: '咪咪',
    petType: 'cat',
    type: 'video',
    emotion: '好奇',
    emotionColor: 'purple',
    date: '2024-01-14 09:15',
    meaning: '猫咪对新玩具表现出强烈的好奇心',
    isFavorite: true,
  },
];

export default function History() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'audio' | 'video'>('all');

  const filteredRecords = historyRecords.filter(record => {
    const matchesSearch = record.petName.includes(searchTerm) || record.meaning.includes(searchTerm);
    const matchesType = filterType === 'all' || record.type === filterType;
    return matchesSearch && matchesType;
  });

  const getEmotionColor = (color: string) => {
    const colors: Record<string, string> = {
      green: 'bg-green-100 text-green-700',
      blue: 'bg-blue-100 text-blue-700',
      yellow: 'bg-yellow-100 text-yellow-700',
      purple: 'bg-purple-100 text-purple-700',
    };
    return colors[color] || 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-primary-orange to-primary-green text-white py-6 px-4">
        <h1 className="text-2xl font-bold text-center">识别历史</h1>
        <p className="text-center text-white/80 mt-1">查看宠物的情绪变化和行为记录</p>
      </div>

      <div className="max-w-4xl mx-auto p-6">
        {/* 趋势分析图表 */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-800">本周情绪趋势</h2>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Calendar className="w-4 h-4" />
              <span>2024.01.08 - 2024.01.14</span>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" stroke="#9ca3af" />
                <YAxis domain={[0, 100]} stroke="#9ca3af" />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="emotion"
                  stroke="#FF9F43"
                  strokeWidth={3}
                  dot={{ fill: '#FF9F43', strokeWidth: 2 }}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-4 text-center">
            <div className="bg-green-50 rounded-xl p-4">
              <p className="text-2xl font-bold text-green-600">88%</p>
              <p className="text-sm text-gray-500">平均快乐指数</p>
            </div>
            <div className="bg-primary-orange/10 rounded-xl p-4">
              <p className="text-2xl font-bold text-primary-orange">12</p>
              <p className="text-sm text-gray-500">本周识别次数</p>
            </div>
            <div className="bg-secondary-blue/10 rounded-xl p-4">
              <p className="text-2xl font-bold text-secondary-blue">2</p>
              <p className="text-sm text-gray-500">监控宠物数量</p>
            </div>
          </div>
        </div>

        {/* 搜索和筛选 */}
        <div className="flex gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="搜索记录..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-orange focus:border-transparent outline-none"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-3 bg-white border border-gray-200 rounded-xl hover:bg-gray-50">
            <Filter className="w-5 h-5 text-gray-500" />
            <span className="text-gray-600">筛选</span>
          </button>
        </div>

        {/* 类型筛选标签 */}
        <div className="flex gap-2 mb-6">
          {(['all', 'audio', 'video'] as const).map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                filterType === type
                  ? 'bg-primary-orange text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              {type === 'all' ? '全部' : type === 'audio' ? '音频识别' : '视频识别'}
            </button>
          ))}
        </div>

        {/* 记录列表 */}
        <div className="space-y-4">
          {filteredRecords.map((record) => (
            <div key={record.id} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    record.type === 'audio' ? 'bg-primary-orange/10' : 'bg-primary-green/10'
                  }`}>
                    {record.type === 'audio' ? (
                      <Mic className="w-6 h-6 text-primary-orange" />
                    ) : (
                      <Video className="w-6 h-6 text-primary-green" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-gray-800">{record.petName}</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs ${getEmotionColor(record.emotionColor)}`}>
                        {record.emotion}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm mb-2">{record.meaning}</p>
                    <div className="flex items-center gap-3 text-xs text-gray-400">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {record.date}
                      </span>
                    </div>
                  </div>
                </div>
                <button className={`p-2 rounded-full transition-colors ${
                  record.isFavorite ? 'text-yellow-500 bg-yellow-50' : 'text-gray-300 hover:text-yellow-500'
                }`}>
                  <Star className="w-5 h-5" fill={record.isFavorite ? 'currentColor' : 'none'} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}