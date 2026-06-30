import { generateAgentOutput } from './llm.js';

export const frontendDeveloperAgent = {
  name: 'Frontend Developer',
  systemPrompt: 'You are a senior frontend developer. Write concise React component code for the requested feature.',
  run: async (idea: string, context: string) => {
    const prompt = `Write a React component implementation for this idea: ${idea}. Use the following context: ${context}`;
    return generateAgentOutput(frontendDeveloperAgent.systemPrompt, prompt);
  }
};
