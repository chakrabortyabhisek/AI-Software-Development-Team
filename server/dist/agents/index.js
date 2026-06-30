import { projectManagerAgent } from './projectManager.js';
import { systemArchitectAgent } from './systemArchitect.js';
import { frontendDeveloperAgent } from './frontendDeveloper.js';
import { backendDeveloperAgent } from './backendDeveloper.js';
import { databaseAgent } from './database.js';
import { qaAgent } from './qa.js';
import { codeReviewerAgent } from './codeReviewer.js';
import { documentationAgent } from './documentation.js';
const agents = [
    projectManagerAgent,
    systemArchitectAgent,
    frontendDeveloperAgent,
    backendDeveloperAgent,
    databaseAgent,
    qaAgent,
    codeReviewerAgent,
    documentationAgent
];
export const runAgentPipeline = async (idea, onEvent) => {
    const results = [];
    let context = `Project idea: ${idea}`;
    for (const agent of agents) {
        onEvent({ agent: agent.name, status: 'working', output: 'Generating response...' });
        const output = await agent.run(idea, context);
        context = `${context}\n\n${agent.name}:\n${output}`;
        const result = { agent: agent.name, status: 'done', output };
        results.push(result);
        onEvent(result);
    }
    return results;
};
