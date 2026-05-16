## 1. 架构设计

```mermaid
graph TD
    A[用户浏览器] --> B[React前端应用]
    B --> C[后端API服务]
    C --> D[Supabase服务]
    C --> E[AI大模型API服务]
    
    subgraph "前端层"
        B
    end
    
    subgraph "后端服务层"
        C
    end
    
    subgraph "数据层"
        D
    end
    
    subgraph "外部AI服务"
        E
    end
```

## 2. 技术描述
- 前端：React@18 + TypeScript + TailwindCSS@3 + Vite
- 初始化工具：vite-init
- 后端：Node.js + Express@4
- 数据库：Supabase (PostgreSQL)
- AI服务：集成第三方大语言模型API，处理音视频分析和自然语言解读

## 3. 路由定义
| 路由 | 用途 |
|------|------|
| / | 登录注册页面，用户身份认证入口 |
| /home | 首页，展示核心功能入口和快捷操作 |
| /recognize | 识别页面，音视频采集和AI分析结果展示 |
| /history | 历史记录页，查看过往识别记录和趋势分析 |
| /pets | 宠物管理页，多宠物信息配置和个性化训练 |
| /profile | 个人中心页，会员订阅和系统设置 |

## 4. API定义

### 4.1 核心API

音频识别接口
```
POST /api/analyze/audio
```

请求：
| 参数名 | 类型 | 是否必填 | 描述 |
|--------|------|----------|------|
| audio_file | file | true | 宠物叫声音频文件，支持mp3/wav格式 |
| pet_id | string | true | 宠物ID，用于个性化模型校准 |
| pet_type | string | true | 宠物类型，如dog/cat |

响应：
| 参数名 | 类型 | 描述 |
|--------|------|------|
| status | boolean | 分析状态 |
| result | object | 包含bark_meaning(叫声含义)、emotion(情绪状态)、suggestions(互动建议) |

视频分析接口
```
POST /api/analyze/video
```

请求：
| 参数名 | 类型 | 是否必填 | 描述 |
|--------|------|----------|------|
| video_file | file | true | 宠物动作视频文件，支持mp4格式 |
| pet_id | string | true | 宠物ID |
| pet_type | string | true | 宠物类型 |

响应：
| 参数名 | 类型 | 描述 |
|--------|------|------|
| status | boolean | 分析状态 |
| result | object | 包含action_meaning(动作含义)、emotion(情绪状态)、suggestions(互动建议) |

用户反馈校准接口
```
POST /api/feedback/calibrate
```

请求：
| 参数名 | 类型 | 是否必填 | 描述 |
|--------|------|----------|------|
| record_id | string | true | 历史记录ID |
| user_correction | string | true | 用户的修正信息 |
| pet_id | string | true | 宠物ID |

## 5. 服务器架构
```mermaid
graph TD
    A[客户端/前端] --> B[控制器层]
    B --> C[服务层]
    C --> D[数据访问层]
    D --> E[(Supabase数据库)]
    C --> F[AI服务客户端]
    F --> G[第三方LLM API]
    
    subgraph Server
        B
        C
        D
        F
    end
```

## 6. 数据模型

### 6.1 数据模型定义
```mermaid
erDiagram
    USERS ||--o{ PETS : owns
    USERS ||--o{ RECOGNITION_RECORDS : creates
    PETS ||--o{ RECOGNITION_RECORDS : has
    
    USERS {
        UUID id PK
        string email UNIQUE
        string phone
        string name
        string plan DEFAULT 'free'
        int usage_count
        timestamp created_at
        timestamp updated_at
    }
    
    PETS {
        UUID id PK
        UUID user_id FK
        string name
        string type
        string breed
        int age
        jsonb custom_model_params
        timestamp created_at
    }
    
    RECOGNITION_RECORDS {
        UUID id PK
        UUID user_id FK
        UUID pet_id FK
        string analysis_type
        jsonb raw_data
        jsonb ai_result
        jsonb user_feedback
        timestamp created_at
    }
```

### 6.2 数据定义语言
用户表(users)
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20),
    name VARCHAR(100) NOT NULL,
    plan VARCHAR(20) DEFAULT 'free' CHECK (plan IN ('free', 'premium')),
    usage_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

GRANT SELECT ON users TO anon;
GRANT ALL PRIVILEGES ON users TO authenticated;
```

宠物表(pets)
```sql
CREATE TABLE pets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    name VARCHAR(100) NOT NULL,
    type VARCHAR(50) NOT NULL,
    breed VARCHAR(100),
    age INTEGER,
    custom_model_params JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_pets_user_id ON pets(user_id);

GRANT SELECT ON pets TO anon;
GRANT ALL PRIVILEGES ON pets TO authenticated;
```

识别记录表(recognition_records)
```sql
CREATE TABLE recognition_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    pet_id UUID NOT NULL,
    analysis_type VARCHAR(20) NOT NULL CHECK (analysis_type IN ('audio', 'video')),
    raw_data JSONB NOT NULL,
    ai_result JSONB NOT NULL,
    user_feedback JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_records_user_id ON recognition_records(user_id);
CREATE INDEX idx_records_pet_id ON recognition_records(pet_id);
CREATE INDEX idx_records_created_at ON recognition_records(created_at DESC);

GRANT SELECT ON recognition_records TO anon;
GRANT ALL PRIVILEGES ON recognition_records TO authenticated;
```