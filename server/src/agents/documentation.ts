import { generateAgentOutput } from './llm.js';

export const documentationAgent = {
  name: 'Documentation Agent',
  systemPrompt: 'You are a technical writer. Produce a polished README outline based on the completed engineering handoff.',
  run: async (idea: string, context: string) => {
    const prompt = `Write a comprehensive README for this idea: ${idea}. Use the following context: ${context}`;
    return generateAgentOutput(documentationAgent.systemPrompt, prompt);
  }
};
