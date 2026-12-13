import { Account } from "../api/endpoints.js";
import { PipecornCommand } from "../lib/base-command.js";

export default class Context extends PipecornCommand {
  static override description =
    "Show the workspace setup in one call: plan and credits, personas, active alerts, recent lists, connected integrations and job title languages. Agents read it before prospecting.";

  static override flags = { ...PipecornCommand.baseFlags };

  async run(): Promise<void> {
    const { flags } = await this.parse(Context);
    const client = await this.client(flags["api-key"]);
    const result = await Account.context(client);
    this.emit(result, flags.format);
  }
}
