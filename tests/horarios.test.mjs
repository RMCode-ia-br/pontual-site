// Usa a mesma função do componente (lib/horarios.ts). Rodar: pnpm test (node --test, sem dependências).
import test from "node:test"
import assert from "node:assert/strict"
import { statusAtendimento, HORARIOS, textoDoGrupo } from "../lib/horarios.ts"

// Macaé = UTC-3 (sem horário de verão). Datas escritas em UTC.
const em = (iso) => statusAtendimento(new Date(iso))

test("segunda 12:00 (15:00Z): aberto até as 18:00", () => {
  assert.deepEqual(em("2026-11-30T15:00:00Z"), { estado: "aberto", texto: "Aberto até as 18:00" })
})
test("segunda 19:00 (22:00Z): fechado no momento", () => {
  assert.equal(em("2026-11-30T22:00:00Z").estado, "fechado-agora")
  assert.equal(em("2026-11-30T22:00:00Z").texto, "Fechado no momento")
})
test("segunda 07:59 (10:59Z): fechado no momento; 08:00 (11:00Z): aberto", () => {
  assert.equal(em("2026-11-30T10:59:00Z").texto, "Fechado no momento")
  assert.equal(em("2026-11-30T11:00:00Z").texto, "Aberto até as 18:00")
})
test("segunda 17:59 (20:59Z): aberto; 18:00 (21:00Z) em ponto: fechado; 18:01: fechado", () => {
  assert.equal(em("2026-11-30T20:59:00Z").texto, "Aberto até as 18:00")
  assert.equal(em("2026-11-30T21:00:00Z").texto, "Fechado no momento")
  assert.equal(em("2026-11-30T21:01:00Z").texto, "Fechado no momento")
})
test("domingo 12:00 (15:00Z de 29/11): fechado hoje", () => {
  assert.deepEqual(em("2026-11-29T15:00:00Z"), { estado: "fechado-hoje", texto: "Fechado hoje" })
})
test("sábado tem horário próprio: 11:59 aberto até as 12:00, 12:00 em ponto fechado", () => {
  assert.equal(em("2026-11-28T14:59:00Z").texto, "Aberto até as 12:00")
  assert.equal(em("2026-11-28T15:00:00Z").texto, "Fechado no momento")
  assert.equal(em("2026-11-28T10:59:00Z").texto, "Fechado no momento")
  assert.equal(em("2026-11-28T11:00:00Z").texto, "Aberto até as 12:00")
})
test("fuso: 2026-11-30T02:00:00Z é domingo 23:00 em Macaé (fechado hoje), mesmo sendo segunda em UTC", () => {
  assert.equal(em("2026-11-30T02:00:00Z").estado, "fechado-hoje")
})
test("fuso do aparelho não interfere (Tóquio): mesma função, mesmo resultado", () => {
  const original = process.env.TZ
  process.env.TZ = "Asia/Tokyo" // segunda 00:30 em Tóquio = domingo 12:30 em Macaé
  try {
    assert.equal(em("2026-11-29T15:30:00Z").estado, "fechado-hoje")
    assert.equal(em("2026-11-30T15:00:00Z").texto, "Aberto até as 18:00")
  } finally {
    if (original === undefined) delete process.env.TZ
    else process.env.TZ = original
  }
})
test("intervalos (almoço), com horários de teste injetados", () => {
  const dois = [{ label: "x", dias: [1], faixas: [{ abre: "08:00", fecha: "12:00" }, { abre: "14:00", fecha: "18:00" }] }]
  const s = (iso) => statusAtendimento(new Date(iso), dois)
  assert.equal(s("2026-11-30T14:00:00Z").texto, "Aberto até as 12:00") // 11:00 em Macaé
  assert.equal(s("2026-11-30T15:30:00Z").texto, "Fechado no momento") // 12:30, almoço
  assert.equal(s("2026-11-30T17:00:00Z").texto, "Aberto até as 18:00") // 14:00 em ponto
})
test("a lista visível sai da mesma fonte", () => {
  assert.deepEqual(HORARIOS.map(textoDoGrupo), ["08:00 – 18:00", "08:00 – 12:00", "Fechado"])
})
