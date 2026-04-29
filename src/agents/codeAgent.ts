import { BaseAgent } from './baseAgent'
import { callLLM } from '../core/llm'

export class CodeAgent extends BaseAgent {
  constructor() {
    super('CodeAgent')
  }

  async run(input: string): Promise<string> {
    const prompt = `
你是一个高级工程师，请基于以下需求生成代码（Vue3 + TS）：

${input}

输出完整代码：
`
    return await callLLM(prompt)
  }
}
