"use server";
import OpenAI from "openai";

export const getResponse = async () => {

    const openai = new OpenAI({
        baseURL: process.env.DEEPSEEK_API_BASE_URL || 'https://api.deepseek.com',
        apiKey: process.env.DEEPSEEK_API_KEY
    });

    const completion = await openai.chat.completions.create({
        messages: [{ role: "system", content: "You are a helpful assistant." }],
        model: "deepseek-chat",
    });

    console.log(completion.choices[0].message.content);

}




