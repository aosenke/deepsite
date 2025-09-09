import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { apiUrl, apiKey, model } = await request.json();

    if (!apiUrl || !apiKey || !model) {
      return NextResponse.json(
        { ok: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    // 测试API连接
    const testResponse = await fetch(`${apiUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: model,
        messages: [
          {
            role: "user",
            content: "Hello, this is a test message."
          }
        ],
        max_tokens: 10,
        temperature: 0.1,
      }),
    });

    if (!testResponse.ok) {
      let errorText = "";
      try {
        errorText = await testResponse.text();
      } catch (e) {
        errorText = "Could not read error response body";
      }

      console.log(`API Test Failed - Status: ${testResponse.status}, Response: ${errorText}`);

      return NextResponse.json(
        {
          ok: false,
          error: `API test failed: ${testResponse.status} ${testResponse.statusText}`,
          details: errorText,
          status: testResponse.status,
          statusText: testResponse.statusText,
          headers: Object.fromEntries(testResponse.headers.entries())
        },
        { status: 400 }
      );
    }

    const responseData = await testResponse.json();

    // 检查响应格式是否符合OpenAI标准
    if (!responseData.choices || !Array.isArray(responseData.choices)) {
      return NextResponse.json(
        {
          ok: false,
          error: "API response format is not OpenAI compatible"
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "API test successful",
      modelInfo: {
        model: responseData.model || model,
        usage: responseData.usage,
      }
    });

  } catch (error) {
    console.error("Custom model test error:", error);
    return NextResponse.json(
      {
        ok: false,
        error: "Network error or invalid API configuration"
      },
      { status: 500 }
    );
  }
}
