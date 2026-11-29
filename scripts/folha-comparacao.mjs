// Uso: node scripts/folha-comparacao.mjs  -> docs/revisoes/fotos-reais/comparacao-*.png
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import sharp from "sharp"
import { FOTOS, processar } from "./tratamento-fotos.mjs"

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const origem = path.join(raiz, "assets-origem", "fotos-servicos")
const saida = path.join(raiz, "docs", "revisoes", "fotos-reais")
const C = 360 // recorte a 100% (pixels do arquivo final)

try {
  fs.mkdirSync(saida, { recursive: true })
  for (const slug of ["box-de-banheiro", "guarda-corpo"]) {
    const foto = FOTOS.find((f) => f.slug === slug)
    const colunas = []
    for (const [etapa, rotulo] of [["ingenua", "Ampliada ingenua (bilinear)"], ["leve", "Leve (median+lanczos3+nitidez)"], ["final", "Final (com grao)"]]) {
      const { buffer, width, height } = await processar(foto, origem, etapa)
      // dois recortes: centro e canto superior esquerdo
      const regioes = [
        { left: Math.round(width * 0.3), top: Math.round(height * 0.3) },
        { left: Math.round(width * 0.05), top: Math.round(height * 0.05) },
      ]
      const pecas = []
      for (const r of regioes) pecas.push(await sharp(buffer).extract({ left: r.left, top: r.top, width: C, height: C }).png().toBuffer())
      const rot = Buffer.from(
        `<svg xmlns="http://www.w3.org/2000/svg" width="${C}" height="28"><rect width="100%" height="100%" fill="#fff"/><text x="6" y="19" font-size="14" font-family="Arial" fill="#111">${rotulo}</text></svg>`,
      )
      colunas.push(
        await sharp({ create: { width: C, height: 28 + C * 2 + 4, channels: 3, background: "#fff" } })
          .composite([
            { input: rot, top: 0, left: 0 },
            { input: pecas[0], top: 28, left: 0 },
            { input: pecas[1], top: 28 + C + 4, left: 0 },
          ])
          .png()
          .toBuffer(),
      )
    }
    await sharp({ create: { width: C * 3 + 8, height: 28 + C * 2 + 4, channels: 3, background: "#fff" } })
      .composite(colunas.map((input, i) => ({ input, top: 0, left: i * (C + 4) })))
      .png()
      .toFile(path.join(saida, `comparacao-${slug}.png`))
    console.log(`comparacao-${slug}.png gerada`)
  }
  console.log("OK: folhas geradas")
} catch (e) {
  console.log(`ERRO: ${e.message}`)
  process.exit(1)
}
