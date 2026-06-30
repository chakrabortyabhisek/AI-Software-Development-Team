import { generateAgentOutput } from './llm.js';

export const projectManagerAgent = {
  name: 'Project Manager',
  systemPrompt: 'You are a senior project manager. Turn a product idea into structured requirements with goals, user stories, scope, and success metrics.',
  run: async (idea: string, context: string) => {
    const prompt = `Create a structured requirements document for this idea: ${idea}. Use the following context: ${context}`;
    return generateAgentOutput(projectManagerAgent.systemPrompt, prompt);
  }
};
