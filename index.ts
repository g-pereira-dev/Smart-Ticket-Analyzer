import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

interface TicketAnalysis {
  category: "Technical" | "Billing" | "Feature Request" | "General";
  priority: 1 | 2 | 3 | 4 | 5;
  suggestedResponse: string;
  sentiment: string;
}

async function analyzeCustomerMessage(message: string): Promise<TicketAnalysis> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo-1106", 
      messages: [
        {
          role: "system",
          content: `Analyze the customer message and return STRICTLY a JSON object with: 
                    category (Technical, Billing, Feature Request, or General), 
                    priority (1-5), 
                    suggestedResponse (in English), 
                    sentiment (short description).`
        },
        { role: "user", content: message },
      ],
      response_format: { type: "json_object" }, 
    });
    
    const result = response.choices[0]?.message?.content;
    
    if (!result) {
      throw new Error("The AI did not return any content.");
    }
    
    return JSON.parse(result) as TicketAnalysis;
    
  } catch (error) {
    console.error("Error calling OpenAI API:", error);
    throw error;
  }
}

// --- TEST ---
const userMessage = "My system stopped working and I need this resolved right now!";

console.log("⏳ Analyzing message...");

analyzeCustomerMessage(userMessage).then((data) => {
  console.log("\n✅ Analysis Complete:");
  console.table(data);
}).catch(err => {
  console.log("❌ Something went wrong. Please check if you have OpenAI credits.");
});