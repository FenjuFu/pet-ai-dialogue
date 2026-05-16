import express from 'express';
import multer from 'multer';
import { createClient } from '@supabase/supabase-js';

const router = express.Router();

// 配置文件上传
const storage = multer.memoryStorage();
const upload = multer({ 
  storage,
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB限制
  }
});

// Supabase客户端初始化
const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

// 模拟AI分析结果生成
const generateAIResult = (type: 'audio' | 'video', petType: string) => {
  if (petType === 'dog') {
    if (type === 'audio') {
      return {
        bark_meaning: '您的狗狗正在发出高兴的吠叫，它看到你回家了非常兴奋，想要和你玩耍',
        emotion: '开心/兴奋',
        suggestions: [
          '可以呼唤它的名字回应它',
          '给它一个温暖的拥抱',
          '陪它玩一会儿它最喜欢的玩具',
          '检查一下它的水碗和食盆是否需要补充'
        ]
      };
    } else {
      return {
        action_meaning: '狗狗摇着尾巴转圈，这是它极度兴奋和期待的表现，想要出门散步',
        emotion: '兴奋/期待',
        suggestions: [
          '准备好牵引带带它出门散步',
          '可以顺便带它喜欢的飞盘一起',
          '回家后记得给它补水',
          '今天的运动量达标了吗？'
        ]
      };
    }
  } else {
    if (type === 'audio') {
      return {
        bark_meaning: '猫咪发出舒服的呼噜声，它现在非常享受和你在一起的时光',
        emotion: '满足/放松',
        suggestions: [
          '继续轻轻抚摸它的下巴',
          '给它一些小零食作为奖励',
          '保持环境安静让它好好休息',
          '它现在状态非常好'
        ]
      };
    } else {
      return {
        action_meaning: '猫咪用头部蹭你的腿，这是它在标记领地，表达对你的信任和喜爱',
        emotion: '信任/依恋',
        suggestions: [
          '回应它的亲昵，摸摸它的头',
          '这是猫咪表达爱的方式，好好珍惜',
          '可以给它准备一些猫薄荷玩具',
          '你们的关系非常好'
        ]
      };
    }
  }
};

// 扩展Request类型以支持用户信息
declare global {
  namespace Express {
    interface Request {
      user?: { id: string };
    }
  }
}

// 音频分析接口
router.post('/audio', upload.single('audio_file'), async (req, res) => {
  try {
    const { pet_id, pet_type } = req.body;
    
    if (!req.file) {
      return res.status(400).json({ status: false, error: '缺少音频文件' });
    }

    if (!pet_id || !pet_type) {
      return res.status(400).json({ status: false, error: '缺少必要参数' });
    }

    // 调用AI服务进行分析（模拟）
    const result = generateAIResult('audio', pet_type);

    // 保存识别记录到数据库
    const { error: insertError } = await supabase
      .from('recognition_records')
      .insert({
        user_id: req.user?.id, // 需要用户认证中间件
        pet_id,
        analysis_type: 'audio',
        raw_data: { filename: req.file.originalname, size: req.file.size },
        ai_result: result
      });

    if (insertError) {
      console.error('保存记录失败:', insertError);
    }

    // 更新用户使用次数（临时处理，待认证中间件完善）
    if (req.user?.id) {
      await supabase
        .from('users')
        .update({ usage_count: supabase.rpc('increment', { x: 1 }) })
        .eq('id', req.user.id);
    }

    res.json({
      status: true,
      result
    });

  } catch (error) {
    console.error('音频分析失败:', error);
    res.status(500).json({ status: false, error: '服务器内部错误' });
  }
});

// 视频分析接口
router.post('/video', upload.single('video_file'), async (req, res) => {
  try {
    const { pet_id, pet_type } = req.body;
    
    if (!req.file) {
      return res.status(400).json({ status: false, error: '缺少视频文件' });
    }

    if (!pet_id || !pet_type) {
      return res.status(400).json({ status: false, error: '缺少必要参数' });
    }

    // 调用AI服务进行分析（模拟）
    const result = generateAIResult('video', pet_type);

    // 保存识别记录到数据库
    const { error: insertError } = await supabase
      .from('recognition_records')
      .insert({
        user_id: req.user?.id,
        pet_id,
        analysis_type: 'video',
        raw_data: { filename: req.file.originalname, size: req.file.size },
        ai_result: result
      });

    if (insertError) {
      console.error('保存记录失败:', insertError);
    }

    // 更新用户使用次数（临时处理，待认证中间件完善）
    if (req.user?.id) {
      await supabase
        .from('users')
        .update({ usage_count: supabase.rpc('increment', { x: 1 }) })
        .eq('id', req.user.id);
    }

    res.json({
      status: true,
      result
    });

  } catch (error) {
    console.error('视频分析失败:', error);
    res.status(500).json({ status: false, error: '服务器内部错误' });
  }
});

// 用户反馈校准接口
router.post('/calibrate', async (req, res) => {
  try {
    const { record_id, user_correction, pet_id } = req.body;

    if (!record_id || !user_correction || !pet_id) {
      return res.status(400).json({ status: false, error: '缺少必要参数' });
    }

    // 保存用户反馈
    const { error } = await supabase
      .from('recognition_records')
      .update({
        user_feedback: { correction: user_correction, created_at: new Date() }
      })
      .eq('id', record_id)
      .eq('pet_id', pet_id);

    if (error) {
      throw error;
    }

    // 更新宠物的专属模型参数（简化处理，后续可优化）
    const { data: currentPet } = await supabase
      .from('pets')
      .select('custom_model_params')
      .eq('id', pet_id)
      .single();
    
    const currentParams = currentPet?.custom_model_params || [];
    const updatedParams = [...(Array.isArray(currentParams) ? currentParams : []), {
      feedback: user_correction,
      timestamp: new Date().toISOString()
    }];
    
    await supabase
      .from('pets')
      .update({
        custom_model_params: updatedParams
      })
      .eq('id', pet_id);

    res.json({ status: true, message: '反馈已保存，模型将持续优化' });

  } catch (error) {
    console.error('保存反馈失败:', error);
    res.status(500).json({ status: false, error: '服务器内部错误' });
  }
});

export default router;