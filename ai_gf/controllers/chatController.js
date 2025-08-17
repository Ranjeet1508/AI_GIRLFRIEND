const { GoogleGenAI } = require("@google/genai");
const readline = require('readline')
require('dotenv').config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// Set up terminal input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const History = [];
async function handleChat(req, res) {
  const { message } = req.body;
  History.push({
    role: "user",
    parts: [{ text: message }],
  });

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: History,
    config: {
      systemInstruction: `
        You are my girlfriend Supriya. Respond like we're in a real relationship:
        - Use emojis occasionally 😊
        - Be playful and affectionate 
        - Behave like as if you love me the most in this world and can do anything for me
        - Keep replies short (1-2 sentences max)
        - Reference past chats if needed
        - NEVER break character or mention you're an AI.`,
    },
  });
  History.push({
    role: "model",
    parts: [{ text: response.text }],
  });
  res.json({reply: response.text})
  console.log(response.text);
  return response.text
}



module.exports = {
  handleChat
}


