// 自定义模型API诊断脚本
// 使用方法: node debug-custom-model.js

const testCustomModelAPI = async (apiUrl, apiKey, model) => {
  console.log('🔍 开始测试自定义模型API...');
  console.log(`API URL: ${apiUrl}`);
  console.log(`Model: ${model}`);
  console.log(`API Key: ${apiKey.substring(0, 10)}...`);
  console.log('');

  try {
    // 测试基本连接
    console.log('1️⃣ 测试基本连接...');
    const response = await fetch(`${apiUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: model,
        messages: [
          {
            role: 'user',
            content: 'Hello, this is a test message.',
          },
        ],
        max_tokens: 10,
        temperature: 0.1,
      }),
    });

    console.log(`响应状态: ${response.status} ${response.statusText}`);
    console.log(`响应头:`, Object.fromEntries(response.headers.entries()));

    if (!response.ok) {
      const errorText = await response.text();
      console.log(`❌ API错误响应: ${errorText}`);

      // 分析常见错误
      if (response.status === 503) {
        console.log('💡 503错误通常表示:');
        console.log('   - 服务器暂时不可用');
        console.log('   - 服务器过载');
        console.log('   - 维护模式');
        console.log('   - 请求频率限制');
      } else if (response.status === 401) {
        console.log('💡 401错误通常表示:');
        console.log('   - API密钥无效');
        console.log('   - API密钥格式错误');
      } else if (response.status === 404) {
        console.log('💡 404错误通常表示:');
        console.log('   - API端点不存在');
        console.log('   - 模型名称错误');
      }

      return false;
    }

    const responseData = await response.json();
    console.log('✅ API测试成功!');
    console.log('响应数据:', JSON.stringify(responseData, null, 2));

    // 检查响应格式
    if (!responseData.choices || !Array.isArray(responseData.choices)) {
      console.log('⚠️ 警告: 响应格式可能不符合OpenAI标准');
    } else {
      console.log('✅ 响应格式符合OpenAI标准');
    }

    return true;
  } catch (error) {
    console.log('❌ 网络错误:', error.message);

    if (error.message.includes('fetch')) {
      console.log('💡 网络错误可能原因:');
      console.log('   - API URL不正确');
      console.log('   - 网络连接问题');
      console.log('   - 防火墙阻止');
    }

    return false;
  }
};

// 示例用法
const exampleUsage = () => {
  console.log('📝 使用示例:');
  console.log('');
  console.log('// 在浏览器控制台中运行:');
  console.log('testCustomModelAPI(');
  console.log('  "https://your-api-url.com",');
  console.log('  "your-api-key",');
  console.log('  "your-model-name"');
  console.log(');');
  console.log('');
  console.log('// 或者直接修改下面的配置并运行此脚本');
};

// 配置您的API信息 (请修改为您的实际配置)
const API_CONFIG = {
  apiUrl: 'https://your-api-url.com',  // 请修改为您的API URL
  apiKey: 'your-api-key',              // 请修改为您的API密钥
  model: 'your-model-name'             // 请修改为您的模型名称
};

// 如果配置了API信息，自动运行测试
if (API_CONFIG.apiUrl !== 'https://your-api-url.com') {
  testCustomModelAPI(API_CONFIG.apiUrl, API_CONFIG.apiKey, API_CONFIG.model);
} else {
  exampleUsage();
}

// 导出函数供浏览器使用
if (typeof window !== 'undefined') {
  window.testCustomModelAPI = testCustomModelAPI;
}
