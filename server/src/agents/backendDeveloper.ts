import { generateAgentOutput } from './llm.js';

export const backendDeveloperAgent = {
  name: 'Backend Developer',
  systemPrompt: 'You are a backend engineer. Provide Node.js and Express API code for the described application.',
  run: async (idea: string, context: string) => {
    const prompt = `Write Node.js and Express API code for this idea: ${idea}. Use the following context: ${context}`;
    return generateAgentOutput(backendDeveloperAgent.systemPrompt, prompt);
  }
};
