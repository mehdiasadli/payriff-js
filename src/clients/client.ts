import { PayriffConfigSchema } from "../lib/schemas";
import type { PayriffConfig } from "../lib/types";
import { RequestClient } from "../utils/request";
import { PayriffV2Client } from "./v2";
import { PayriffV3Client } from "./v3";

export class Payriff {
  public v2: PayriffV2Client;
  public v3: PayriffV3Client;
  private client: RequestClient;

  constructor(config: PayriffConfig) {
    const validatedConfig = PayriffConfigSchema.parse(config);
    this.client = new RequestClient(validatedConfig);

    this.v2 = new PayriffV2Client(this.client, validatedConfig.merchantId);
    this.v3 = new PayriffV3Client(this.client);
  }
}
