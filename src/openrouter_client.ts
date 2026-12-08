export interface RouteSpec {
  model: string;
  thinkingEffort: "low" | "medium" | "high";
  maxContext: number;
  multimodal: boolean;
}

const spec: RouteSpec = {
  model: "qwen/qwen4-max",
  thinkingEffort: "high",
  maxContext: 1_000_000,
  multimodal: true,
};

console.log(`qwen4-max-free-desktop | model=${spec.model} | effort=${spec.thinkingEffort} | ctx=${spec.maxContext}`);
