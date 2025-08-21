import 'dotenv/config'
import OpenAI from 'openai'

const client = new OpenAI({
    apiKey: process.env.GEMINI_API_KEY,
    baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/"
})

const response = await client.chat.completions.create({
    model: "gemini-1.5-flash",
    messages: [{ role: "user",content: "Who are you and do you know me ?" }]
})

console.log(response.choices[0].message.content)