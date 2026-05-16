import { useState } from 'react';
import { User, Bell, Shield, HelpCircle, CreditCard, LogOut, ChevronRight, Crown, Zap, Infinity, Database, Clock } from 'lucide-react';

export default function Profile() {
  const [currentPlan, setCurrentPlan] = useState<'free' | 'premium'>('free');
  const userInfo = {
    name: '张三',
    email: 'zhangsan@example.com',
    avatar: '👤',
    usageToday: 3,
    usageLimit: currentPlan === 'free' ? 5 : 999999,
  };

  const plans = [
    {
      id: 'monthly',
      name: '月度会员',
      price: '29.9',
      originalPrice: '49',
      period: '/月',
      features: ['无限次识别', '永久历史记录', '专属模型训练', '优先客服支持'],
    },
    {
      id: 'yearly',
      name: '年度会员',
      price: '199',
      originalPrice: '359',
      period: '/年',
      features: ['月度会员全部权益', '节省45%费用', '专属客服1对1', 'AI模型优先更新'],
      popular: true,
    },
  ];

  const menuItems = [
    { icon: Bell, label: '通知设置', desc: '管理推送通知' },
    { icon: Shield, label: '隐私设置', desc: '数据安全与隐私' },
    { icon: CreditCard, label: '支付管理', desc: '订阅与账单' },
    { icon: HelpCircle, label: '帮助中心', desc: '常见问题解答' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-primary-orange to-primary-green text-white py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center text-4xl">
              {userInfo.avatar}
            </div>
            <div>
              <h2 className="text-2xl font-bold">{userInfo.name}</h2>
              <p className="text-white/80">{userInfo.email}</p>
              <div className="mt-2 inline-flex items-center gap-1 px-3 py-1 bg-white/20 rounded-full text-sm">
                {currentPlan === 'free' ? (
                  <>
                    <Clock className="w-3 h-3" />
                    免费版
                  </>
                ) : (
                  <>
                    <Crown className="w-3 h-3" />
                    高级会员
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6">
        {/* 使用情况卡片 */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h3 className="font-bold text-gray-800 mb-4">今日使用情况</h3>
          <div className="flex items-center justify-between mb-3">
            <span className="text-gray-600">已使用 {userInfo.usageToday} 次识别</span>
            <span className="text-gray-800 font-medium">剩余 {Math.max(0, userInfo.usageLimit - userInfo.usageToday)} 次</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
            <div
              className="bg-gradient-to-r from-primary-orange to-primary-green h-2 rounded-full transition-all"
              style={{ width: `${(userInfo.usageToday / userInfo.usageLimit) * 100}%` }}
            ></div>
          </div>
          {currentPlan === 'free' && (
            <p className="text-sm text-gray-500">升级到高级会员即可享受无限次识别服务</p>
          )}
        </div>

        {/* 会员订阅卡片 */}
        {currentPlan === 'free' && (
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl shadow-lg p-6 mb-6 border border-amber-200">
            <div className="flex items-center gap-2 mb-4">
              <Crown className="w-6 h-6 text-amber-500" />
              <h3 className="text-lg font-bold text-gray-800">升级高级会员</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              {plans.map((plan) => (
                <div
                  key={plan.id}
                  className={`relative bg-white rounded-xl p-4 border-2 transition-all ${
                    plan.popular ? 'border-primary-orange' : 'border-gray-200'
                  }`}
                >
                  {plan.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary-orange text-white text-xs rounded-full">
                      最受欢迎
                    </span>
                  )}
                  <h4 className="font-bold text-gray-800">{plan.name}</h4>
                  <div className="mt-2">
                    <span className="text-2xl font-bold text-primary-orange">¥{plan.price}</span>
                    <span className="text-gray-500">{plan.period}</span>
                    <span className="block text-xs text-gray-400 line-through">¥{plan.originalPrice}</span>
                  </div>
                  <ul className="mt-4 space-y-2">
                    {plan.features.slice(0, 2).map((feature, index) => (
                      <li key={index} className="text-xs text-gray-600 flex items-center gap-1">
                        <span className="w-1 h-1 bg-primary-green rounded-full"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => setCurrentPlan('premium')}
                    className={`w-full mt-4 py-2 rounded-lg font-medium transition-all ${
                      plan.popular
                        ? 'bg-primary-orange text-white hover:bg-primary-orange/90'
                        : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                    }`}
                  >
                    立即开通
                  </button>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="flex flex-col items-center gap-2">
                <Infinity className="w-8 h-8 text-primary-green" />
                <span className="text-xs text-gray-600 text-center">无限识别</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Database className="w-8 h-8 text-secondary-blue" />
                <span className="text-xs text-gray-600 text-center">永久存储</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Zap className="w-8 h-8 text-amber-500" />
                <span className="text-xs text-gray-600 text-center">专属模型</span>
              </div>
            </div>
          </div>
        )}

        {/* 菜单列表 */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {menuItems.map((item, index) => (
            <button
              key={index}
              className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-gray-600" />
                </div>
                <div className="text-left">
                  <p className="font-medium text-gray-800">{item.label}</p>
                  <p className="text-xs text-gray-500">{item.desc}</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          ))}

          <button className="w-full flex items-center justify-center gap-2 p-4 text-red-500 hover:bg-red-50 transition-colors">
            <LogOut className="w-5 h-5" />
            <span className="font-medium">退出登录</span>
          </button>
        </div>

        <p className="text-center text-xs text-gray-400 mt-6">人宠AI对话系统 v1.0.0</p>
      </div>
    </div>
  );
}