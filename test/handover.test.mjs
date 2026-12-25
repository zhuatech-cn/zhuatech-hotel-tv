// 上海如静知华信息科技有限公司 · https://www.zhuatech.cn/ 商业授权或定制开发请微信添加微信号zhuatech或zhuatech2进行咨询。
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  reconcile,
  example,
  fields,
  normal,
  csv,
} from "../public/handover.mjs";
test("抽查正例与风险，输入保持不变", () => {
  const prior = structuredClone(example);
  const out = reconcile(example);
  assert.deepEqual(example, prior);
  assert.ok(out.rows.some((row) => row[1] === normal));
  assert.ok(out.rows.some((row) => row[1] === "超时"));
  assert.ok(JSON.stringify(out).includes("15 分钟"));
});
test("拒绝重复、空批次、缺列、未知字段及越界数量", () => {
  for (const a of [
    [],
    [example[0], example[0]],
    [{}],
    [{ ...example[0], extra: 9 }],
    Array(501).fill(example[0]),
  ])
    assert.throws(() => reconcile(a));
});
test("导出不会将外部文本当作表格公式", () => {
  assert.ok(csv([["=2+3", "  @x", 'x"y']]).includes(`"'=2+3","'  @x","x""y"`));
});
test("领域边界及例外处理", () => {
  assert.throws(() =>
    reconcile([{ ...example[0], 受理时间: "2026-02-30T09:00" }]),
  );
  assert.throws(() =>
    reconcile([{ ...example[0], 首次响应时间: "2026-01-01T10:01" }]),
  );
  assert.equal(
    reconcile([{ ...example[1], 快照时间: "2026-01-01T09:20" }]).rows[0][1],
    "待响应",
  );
});
