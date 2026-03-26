import { GoogleGenAI } from "@google/genai";
import readlineSync from "readline-sync";
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

const ai = new GoogleGenAI({
  apiKey: " AIzaSyA1k9rp6y-usBGH2S69AJW4plihXbsU5Bw ",
});
const History = [];
async function chatting(userProblem) {
  History.push({ 
        role:'user',
        parts:[{text:userProblem}]
  });
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: History,
  });
  console.log("\n");
  console.log(response.text);
}

async function main() {
  const userProblem = readlineSync.question("Enter your problem:==> ");
  await chatting(userProblem);
  main();
}

main();
