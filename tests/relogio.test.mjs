// Usa as mesmas funções do componente (lib/horarios.ts). Rodar: pnpm test
import test from "node:test"
import assert from "node:assert/strict"
import { angulosRelogio, proximoAngulo } from "../lib/horarios.ts"

const em = (iso) => angulosRelogio(new Date(iso))

test("03:15 em Macaé (06:15Z): hora 97,5°, minuto 90°", () => {
  assert.deepEqual(em("2026-11-30T06:15:00Z"), { hora: 97.5, minuto: 90 })
})
test("12:00 em Macaé (15:00Z): 0° e 0°", () => {
  assert.deepEqual(em("2026-11-30T15:00:00Z"), { hora: 0, minuto: 0 })
})
test("18:30 em Macaé (21:30Z): hora 195°, minuto 180°", () => {
  assert.deepEqual(em("2026-11-30T21:30:00Z"), { hora: 195, minuto: 180 })
})
test("00:05 em Macaé (03:05Z): hora 2,5°, minuto 30°", () => {
  assert.deepEqual(em("2026-11-30T03:05:00Z"), { hora: 2.5, minuto: 30 })
})
test("UTC 02:00 é 23:00 em Macaé: hora 330°, não 60°", () => {
  assert.deepEqual(em("2026-11-30T02:00:00Z"), { hora: 330, minuto: 0 })
})
test("fuso do aparelho (Tóquio) não interfere", () => {
  const original = process.env.TZ
  process.env.TZ = "Asia/Tokyo"
  try {
    assert.deepEqual(em("2026-11-30T06:15:00Z"), { hora: 97.5, minuto: 90 })
  } finally {
    if (original === undefined) delete process.env.TZ
    else process.env.TZ = original
  }
})
test("virada 59 -> 00 minutos: segue para a frente (354° -> 360°), sem volta para trás", () => {
  assert.deepEqual(proximoAngulo(354, 0), { angulo: 360, delta: 6 })
  assert.deepEqual(proximoAngulo(360, 6), { angulo: 366, delta: 6 })
})
test("virada 11 -> 12 horas: 359,5° -> 360°", () => {
  assert.deepEqual(proximoAngulo(359.5, 0), { angulo: 360, delta: 0.5 })
})
test("sem mudança: delta 0; salto grande aparece em delta (para desligar a transição)", () => {
  assert.equal(proximoAngulo(90, 90).delta, 0)
  assert.equal(Math.abs(proximoAngulo(10, 190).delta), 180)
})
