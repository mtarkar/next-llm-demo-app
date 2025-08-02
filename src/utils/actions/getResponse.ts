"use server";
import OpenAI from "openai";

export const getResponse = async () => {

    const openai = new OpenAI({
        baseURL: process.env.API_BASE_URL,
        apiKey: process.env.API_KEY
    });

    const completion = await openai.chat.completions.create({
        messages: [{ role: "system", content: "You are a helpful assistant." }],
        model: "deepseek-chat",
    });

    console.log(completion.choices[0].message.content);

}




