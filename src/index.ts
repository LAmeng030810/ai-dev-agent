import { Orchestrator } from './core/orchestrator'

async function main() {
  const input = process.argv.slice(2).join(' ')

  if (!input) {
    console.log('请输入需求，例如：')
    console.log('npm run dev "做一个登录页面"')
    return
  }

  const orchestrator = new Orchestrator()
  const result = await orchestrator.runWorkflow(input)

  console.log('\n====== 最终输出 ======')
  console.log(result)
}

main()
