import { BaseAgent } from './baseAgent'
import { callLLM } from '../core/llm'

export class TestAgent extends BaseAgent {
  constructor() {
    super('TestAgent')
  }

  async run(input: string): Promise<string> {
    const prompt = `
请为以下代码生成单元测试（Vitest）：

${input}
`
    return await callLLM(prompt)
  }
}
