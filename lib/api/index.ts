import { createHttpApi } from "./http";
import { createMockApi } from "./mock";
export const isDemo = process.env.NEXT_PUBLIC_API !== "http";
export const api = isDemo ? createMockApi() : createHttpApi();
export * from "./types";
