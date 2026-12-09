import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { status1Schema, type Status1 } from "./status1.js";

export type AutomateSessionsJsonRequest = {
  status?: Status1;
  reason?: string;
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automateSessionsJsonRequestSchema: Schema<AutomateSessionsJsonRequest> =
  s.object<AutomateSessionsJsonRequest>(
    {
      status: s.optional(s.lazy(() => status1Schema)),
      reason: s.optional(s.string()),
      name: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
