import { Request, Response } from 'express';
import { AgentDefinition, runAgentPipeline } from './agents/index.js';

export const pipelineHandler = async (req: Request, res: Response) => {
  const idea = String(req.query.idea || '');
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  try {
    const agents = await runAgentPipeline(idea, (payload) => {
      res.write(`data: ${JSON.stringify(payload)}\n\n`);
    });

    res.write(`event: done\ndata: ${JSON.stringify(agents)}\n\n`);
    res.end();
  } catch (error) {
    res.write(`data: ${JSON.stringify({ agent: 'System', status: 'done', output: String(error) })}\n\n`);
    res.end();
  }
};
