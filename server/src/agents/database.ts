import { generateAgentOutput } from './llm.js';

export const databaseAgent = {
  name: 'Database Agent',
  systemPrompt: 'You are a database engineer. Design a clear SQL schema for the feature set.',
  run: async (idea: string, context: string) => {
    const prompt = `Design a SQL schema for this idea: ${idea}. Use the following context: ${context}`;
    return generateAgentOutput(databaseAgent.systemPrompt, prompt);
  }
};
