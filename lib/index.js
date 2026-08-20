import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "选书方法";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "book_pick",
    description: "选书方法：按参数精确计算，返回明确建议。",
    parameters: {"goal":{"type":"string","description":"目的：提升技能/拓宽视野/放松/经典，默认提升技能"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const goal = a.goal || "提升技能";
  const t = { "提升技能": "选经典入门（豆瓣8分+/领域必读），别一上来啃大部头", "拓宽视野": "跨界书（历史/心理/科普），看推荐书单", "放松": "畅销小说/散文（开心就好）", "经典": "先读导读/书评再决定" }[goal] || "豆瓣8分+";
  return { output: { goal, advice: t, note: "选书：先看评分与书评（豆瓣/微信读书）、技能类从入门到进阶、'读不下去就换'（时间宝贵）。" } };
})(args),
  }));
}

export { apply, inject, name };
