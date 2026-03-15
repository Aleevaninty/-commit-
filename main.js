

import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize the model
const genAI = new GoogleGenerativeAI(`${import.meta.env.GEM_API_KEY}`);

const model = genAI.getGenerativeModel({ model: "gemini-pro" });

async function getResponse() {
    const message = await model.generateContent("hi");
    const response = await message.response;
    const text = response.text();

    console.log(text);
}

getResponse();

