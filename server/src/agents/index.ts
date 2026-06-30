import { projectManagerAgent } from './projectManager.js';
import { systemArchitectAgent } from './systemArchitect.js';
import { frontendDeveloperAgent } from './frontendDeveloper.js';
import { backendDeveloperAgent } from './backendDeveloper.js';
import { databaseAgent } from './database.js';
import { qaAgent } from './qa.js';
import { codeReviewerAgent } from './codeReviewer.js';
import { documentationAgent } from './documentation.js';

export type AgentDefinition = {
  name: string;
  systemPrompt: string;
  run: (idea: string, context: string) => Promise<string>;
};

export type PipelineEvent = {
  agent: string;
  status: 'working' | 'done';
  output: string;
};

const agents: AgentDefinition[] = [
  projectManagerAgent,
  systemArchitectAgent,
  frontendDeveloperAgent,
  backendDeveloperAgent,
  databaseAgent,
  qaAgent,
  codeReviewerAgent,
  documentationAgent
];

export const runAgentPipeline = async (idea: string, onEvent: (event: PipelineEvent) => void): Promise<PipelineEvent[]> => {
  const results: PipelineEvent[] = [];
  let context = `Project idea: ${idea}`;

  for (const agent of agents) {
    onEvent({ agent: agent.name, status: 'working', output: 'Generating response...' });
    const output = await agent.run(idea, context);
    context = `${context}\n\n${agent.name}:\n${output}`;
    const result: PipelineEvent = { agent: agent.name, status: 'done', output };
    results.push(result);
    onEvent(result);
  }

  return results;
};
