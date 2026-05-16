import { useState, useRef } from 'react';
import { Mic, Video, Upload, Loader2, Volume2, Activity, Heart } from 'lucide-react';

interface AnalysisResult {
  bark_meaning?: string;
  action_meaning?: string;
  emotion: string;
  suggestions: string[];
}

export default function Recognize() {
  const [isRecording, setIsRecording] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [recordingType, setRecordingType] = useState<'audio' | 'video' | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);

  const startRecording = async (type: 'audio' | 'video') => {
    setRecordingType(type);
    setIsRecording(true);
    setAnalysisResult(null);
    
    try {
      if (type === 'audio') {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaStreamRef.current = stream;
      } else {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        mediaStreamRef.current = stream;
      }
      
      // 模拟录制5秒后停止并开始分析
      setTimeout(() => {
        stopRecording();
        startAnalysis();
      }, 5000);
    } catch (error) {
      console.error('无法访问媒体设备:', error);
      setIsRecording(false);
    }
  };

  const stopRecording = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(track => track.stop());
      mediaStreamRef.current = null;
    }
    setIsRecording(false);
  };

  const startAnalysis = () => {
    setIsAnalyzing(true);
    
    // 模拟AI分析过程
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalysisResult({
        ...(recordingType === 'audio' ? {
          bark_meaning: '您的狗狗正在发出高兴的吠叫，它看到你回家了非常兴奋，想要和你玩耍'
        } : {
          action_meaning: '猫咪摇着尾巴靠近你，这是它信任和喜爱你的表现，想要你的抚摸'
        }),
        emotion: '开心/兴奋',
        suggestions: [
          '可以呼唤它的名字回应它',
          '给它一个温暖的拥抱',
          '陪它玩一会儿它最喜欢的玩具',
          '检查一下它的水碗和食盆是否需要补充'
        ]
      });
    }, 3000);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'audio' | 'video') => {
    setRecordingType(type);
    startAnalysis();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-primary-orange to-primary-green text-white py-6 px-4">
        <h1 className="text-2xl font-bold text-center">AI智能识别</h1>
        <p className="text-center text-white/80 mt-1">录制或上传宠物的音视频，让AI解读它的心声</p>
      </div>

      <div className="max-w-2xl mx-auto p-6">
        {/* 录制/上传区域 */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
          {!isRecording && !isAnalyzing && !analysisResult && (
            <div className="grid grid-cols-2 gap-6">
              <button
                onClick={() => startRecording('audio')}
                className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-primary-orange/50 rounded-2xl hover:bg-primary-orange/5 hover:border-primary-orange transition-all group"
              >
                <div className="w-16 h-16 bg-primary-orange/10 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Mic className="w-8 h-8 text-primary-orange" />
                </div>
                <span className="font-medium text-gray-800">录制声音</span>
                <span className="text-sm text-gray-500 mt-1">分析宠物叫声</span>
              </button>

              <button
                onClick={() => startRecording('video')}
                className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-primary-green/50 rounded-2xl hover:bg-primary-green/5 hover:border-primary-green transition-all group"
              >
                <div className="w-16 h-16 bg-primary-green/10 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Video className="w-8 h-8 text-primary-green" />
                </div>
                <span className="font-medium text-gray-800">录制视频</span>
                <span className="text-sm text-gray-500 mt-1">分析宠物动作</span>
              </button>
            </div>
          )}

          {/* 录制中状态 */}
          {isRecording && (
            <div className="text-center py-12">
              <div className="relative inline-block">
                <div className={`w-24 h-24 bg-red-500 rounded-full flex items-center justify-center ${isRecording ? 'animate-pulse' : ''}`}>
                  {recordingType === 'audio' ? (
                    <Volume2 className="w-12 h-12 text-white" />
                  ) : (
                    <Video className="w-12 h-12 text-white" />
                  )}
                </div>
                <div className="absolute -inset-4 border-4 border-red-300 rounded-full animate-ping"></div>
              </div>
              <p className="mt-6 text-lg font-medium text-gray-800">正在录制中...</p>
              <p className="text-gray-500 mt-2">正在捕捉{recordingType === 'audio' ? '声音' : '画面'}，请稍候</p>
              <button
                onClick={stopRecording}
                className="mt-6 px-6 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-colors"
              >
                停止录制
              </button>
            </div>
          )}

          {/* 分析中状态 */}
          {isAnalyzing && (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-secondary-blue/10 rounded-full flex items-center justify-center mx-auto">
                <Loader2 className="w-12 h-12 text-secondary-blue animate-spin" />
              </div>
              <p className="mt-6 text-lg font-medium text-gray-800">AI正在分析中...</p>
              <div className="max-w-xs mx-auto mt-4">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-secondary-blue h-2 rounded-full animate-pulse" style={{ width: '70%' }}></div>
                </div>
                <p className="text-sm text-gray-500 mt-2">正在解读宠物的情绪和需求</p>
              </div>
            </div>
          )}

          {/* 分析结果展示 */}
          {analysisResult && (
            <div className="bg-gradient-to-br from-primary-orange/10 to-primary-green/10 rounded-2xl p-6">
              <div className="text-center mb-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                  <Activity className="w-4 h-4" />
                  分析完成
                </div>
              </div>

              {/* 情绪状态 */}
              <div className="bg-white rounded-xl p-4 mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <Heart className="w-5 h-5 text-red-500" />
                  <span className="font-medium text-gray-800">情绪状态</span>
                </div>
                <span className="inline-block px-3 py-1 bg-secondary-pink/20 text-secondary-pink rounded-full text-sm">
                  {analysisResult.emotion}
                </span>
              </div>

              {/* 含义解读 */}
              <div className="bg-white rounded-xl p-4 mb-4">
                <span className="font-medium text-gray-800 block mb-2">AI解读</span>
                <p className="text-gray-600 leading-relaxed">
                  {analysisResult.bark_meaning || analysisResult.action_meaning}
                </p>
              </div>

              {/* 互动建议 */}
              <div className="bg-white rounded-xl p-4">
                <span className="font-medium text-gray-800 block mb-3">贴心建议</span>
                <ul className="space-y-2">
                  {analysisResult.suggestions.map((suggestion, index) => (
                    <li key={index} className="flex items-start gap-2 text-gray-600 text-sm">
                      <span className="w-5 h-5 bg-primary-green/20 text-primary-green rounded-full flex items-center justify-center text-xs flex-shrink-0">
                        {index + 1}
                      </span>
                      {suggestion}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => setAnalysisResult(null)}
                className="w-full mt-6 py-3 bg-gradient-to-r from-primary-orange to-primary-green text-white rounded-xl font-medium hover:shadow-lg transition-all"
              >
                再次识别
              </button>
            </div>
          )}
        </div>

        {/* 文件上传选项 */}
        {!isRecording && !isAnalyzing && !analysisResult && (
          <div className="grid grid-cols-2 gap-4">
            <label className="flex items-center justify-center gap-2 py-4 border-2 border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
              <Upload className="w-5 h-5 text-gray-500" />
              <span className="text-gray-600">上传音频文件</span>
              <input
                type="file"
                accept="audio/*"
                className="hidden"
                onChange={(e) => e.target.files?.[0] && handleFileUpload(e, 'audio')}
              />
            </label>
            <label className="flex items-center justify-center gap-2 py-4 border-2 border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
              <Upload className="w-5 h-5 text-gray-500" />
              <span className="text-gray-600">上传视频文件</span>
              <input
                type="file"
                accept="video/*"
                className="hidden"
                onChange={(e) => e.target.files?.[0] && handleFileUpload(e, 'video')}
              />
            </label>
          </div>
        )}
      </div>
    </div>
  );
}