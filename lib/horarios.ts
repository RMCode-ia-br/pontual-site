// Horários de atendimento: fonte única da lista exibida e do status "aberto/fechado".
// Sem imports e só sintaxe apagável pelo TypeScript, para rodar direto em `node --test`.

export type Faixa = { abre: string; fecha: string } // "HH:MM"; o fechamento é exclusivo

export type GrupoHorario = {
  label: string
  dias: number[] // 0 = domingo ... 6 = sábado
  faixas: Faixa[] // vazio = fechado
}

export const FUSO = "America/Sao_Paulo"

export const HORARIOS: GrupoHorario[] = [
  { label: "Segunda a Sexta", dias: [1, 2, 3, 4, 5], faixas: [{ abre: "08:00", fecha: "18:00" }] },
  { label: "Sábado", dias: [6], faixas: [{ abre: "08:00", fecha: "12:00" }] },
  { label: "Domingo", dias: [0], faixas: [] },
]

export function textoDoGrupo(grupo: GrupoHorario): string {
  if (grupo.faixas.length === 0) return "Fechado"
  return grupo.faixas.map((f) => `${f.abre} – ${f.fecha}`).join(" e ")
}

export type EstadoAtendimento = "aberto" | "fechado-agora" | "fechado-hoje"

export type StatusAtendimento = {
  estado: EstadoAtendimento
  texto: string
}

const DIAS_EN: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }

function paraMinutos(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number)
  return h * 60 + m
}

// Dia da semana, hora e minuto no fuso de Macaé, independentemente do fuso do aparelho.
export function relogioDeMacae(agora: Date): { dia: number; minutos: number } {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: FUSO,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(agora)
  const pega = (tipo: string) => partes.find((p) => p.type === tipo)?.value ?? ""
  return {
    dia: DIAS_EN[pega("weekday")],
    minutos: Number(pega("hour")) * 60 + Number(pega("minute")),
  }
}

export function statusAtendimento(agora: Date, horarios: GrupoHorario[] = HORARIOS): StatusAtendimento {
  const { dia, minutos } = relogioDeMacae(agora)
  const grupo = horarios.find((g) => g.dias.includes(dia))
  const faixas = grupo ? grupo.faixas : []
  if (faixas.length === 0) return { estado: "fechado-hoje", texto: "Fechado hoje" }
  const atual = faixas.find((f) => minutos >= paraMinutos(f.abre) && minutos < paraMinutos(f.fecha))
  if (atual) return { estado: "aberto", texto: `Aberto até as ${atual.fecha}` }
  return { estado: "fechado-agora", texto: "Fechado no momento" }
}

// ---- Relógio do ícone "Horário de atendimento" ----

// Ângulos dos ponteiros (graus, a partir das 12h, sentido horário) na hora de Macaé.
export function angulosRelogio(agora: Date): { hora: number; minuto: number } {
  const { minutos } = relogioDeMacae(agora)
  const h = Math.floor(minutos / 60)
  const m = minutos % 60
  return { hora: (h % 12) * 30 + m * 0.5, minuto: m * 6 }
}

// Menor giro (-180 a 180) do ângulo anterior até o alvo, somado ao anterior. O ângulo pode passar de 360,
// então a virada (59 -> 00 minutos, 11 -> 12 horas) nunca dá a volta inteira para trás.
export function proximoAngulo(anterior: number, alvo: number): { angulo: number; delta: number } {
  const delta = ((((alvo - anterior) % 360) + 360 + 180) % 360) - 180
  return { angulo: anterior + delta, delta }
}
