import { generateAgentOutput } from './llm.js';

export const codeReviewerAgent = {
  name: 'Code Reviewer',
  systemPrompt: 'You are an experienced code reviewer. Suggest improvements for maintainability, security, and architecture.',
  run: async (idea: string, context: string) => {
    const prompt = `Review the implementation plan for this idea: ${idea}. Use the following context: ${context}`;
    return generateAgentOutput(codeReviewerAgent.systemPrompt, prompt);
  }
};
