import { Anthropic } from '@anthropic-ai/sdk';
const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY || '' });
export const generateAgentOutput = async (systemPrompt, userPrompt) => {
    if (process.env.USE_MOCK_LLM === 'true' || !process.env.ANTHROPIC_API_KEY) {
        return `Mock response for prompt: ${userPrompt}`;
    }
    const response = await anthropic.messages.create({
        model: 'claude-sonnet-4-6',
        max_tokens: 1200,
        system: systemPrompt,
        messages: [{ role: 'user', content: userPrompt }]
    });
    const content = response.content[0];
    if (content.type !== 'text') {
        return 'No text returned.';
    }
    return content.text;
};
