# 🧠 Smart Ticket Analyzer (AI-Powered)

A lightweight Node.js/TypeScript application that integrates with the **OpenAI API** to automatically triage and analyze customer support tickets. 

## 🎯 The Goal
Demonstrate how to enforce strict JSON outputs from Large Language Models (LLMs) and strongly type the results using TypeScript interfaces. This eliminates "hallucinations" and ensures the AI output can be reliably used in production systems.

## 🚀 Technologies
- **TypeScript** / Node.js
- **OpenAI API** (gpt-3.5-turbo)
- **ES Modules** (ESM)

## 💡 How it works
1. The script receives a raw customer message.
2. It constructs a prompt leveraging the `response_format: { type: "json_object" }` feature from OpenAI.
3. The API returns a strictly formatted JSON containing:
   - `category` (Technical, Billing, etc.)
   - `priority` (1-5 scale)
   - `suggestedResponse`
   - `sentiment`
4. TypeScript parses and validates the object against a defined Interface.

## 🛠️ Run it locally
1. Clone the repo and run `npm install`.
2. Create a `.env` file with your `OPENAI_API_KEY`.
3. Run the analyzer:
```bash
npx ts-node --esm index.ts