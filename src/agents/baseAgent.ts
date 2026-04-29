export abstract class BaseAgent {
  name: string

  constructor(name: string) {
    this.name = name
  }

  abstract run(input: string): Promise<string>
}
