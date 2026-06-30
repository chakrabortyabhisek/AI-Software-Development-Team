import { generateAgentOutput } from './llm.js';

export const systemArchitectAgent = {
  name: 'System Architect',
  systemPrompt: 'You are a principal software architect. Design a simple but robust technical architecture for the described application.',
  run: async (idea: string, context: string) => {
    const prompt = `Design a technical architecture for this idea: ${idea}. Use the following context: ${context}`;
    return generateAgentOutput(systemArchitectAgent.systemPrompt, prompt);
  }
};
