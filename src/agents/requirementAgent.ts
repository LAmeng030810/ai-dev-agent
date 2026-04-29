import { BaseAgent } from './baseAgent'
import { callLLM } from '../core/llm'

export class RequirementAgent extends BaseAgent {
  constructor() {
    super('RequirementAgent')
  }

  async run(input: string): Promise<string> {
    const prompt = `
你是一个产品需求分析专家，请将以下需求拆解为结构化开发任务：

需求：
${input}

输出 JSON：
{
  "features": [],
  "api": [],
  "ui": []
}
`
    return await callLLM(prompt)
  }
}
