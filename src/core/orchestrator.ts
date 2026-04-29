import { RequirementAgent } from '../agents/requirementAgent'
import { CodeAgent } from '../agents/codeAgent'
import { TestAgent } from '../agents/testAgent'

export class Orchestrator {
  private requirementAgent = new RequirementAgent()
  private codeAgent = new CodeAgent()
  private testAgent = new TestAgent()

  async runWorkflow(userInput: string) {
    console.log('🚀 开始 AI 开发流程\n')

    // 1. 需求解析
    const requirement = await this.requirementAgent.run(userInput)
    console.log('📌 需求拆解完成:\n', requirement)

    // 2. 代码生成
    const code = await this.codeAgent.run(requirement)
    console.log('💻 代码生成完成\n')

    // 3. 测试生成
    const test = await this.testAgent.run(code)
    console.log('🧪 测试生成完成\n')

    return {
      requirement,
      code,
      test,
    }
  }
}
