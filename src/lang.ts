import { OpenAI } from "@langchain/openai";

// 使用例（エラーハンドリング付き）
async function testModel() {
  try {
    const model = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      modelName: "gpt-3.5-turbo-instruct", // または "gpt-4" などの適切なモデル
      temperature: 0.7,
      maxTokens: 256, // 追加: 出力の最大トークン数を指定
    });
    // @ts-ignore - invoke メソッドは実行時に存在します
    const response = await model.invoke("おはようございます。あなたは？");
    console.debug(response);
  } catch (error) {
    console.error("OpenAI Error:", error);
  }
}

testModel();


