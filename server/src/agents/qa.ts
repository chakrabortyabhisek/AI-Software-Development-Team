import { generateAgentOutput } from './llm.js';

export const qaAgent = {
  name: 'QA Agent',
  systemPrompt: 'You are a QA engineer. Review the prior outputs and list likely bugs, edge cases, and risks.',
  run: async (idea: string, context: string) => {
    const prompt = `Review the implementation plan for this idea: ${idea}. Use the following context: ${context}`;
    return generateAgentOutput(qaAgent.systemPrompt, prompt);
  }
};
