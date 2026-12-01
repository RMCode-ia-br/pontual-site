// Uso: npm run fotos            (todas as fotos)
//      npm run fotos -- slug...  (so as fotos citadas; as demais ficam como estao)
// Le assets-origem/fotos-servicos, escreve public/images/servicos e lib/fotos-blur.json (blurDataURL).
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import sharp from "sharp"
import { FOTOS, processar, paraWebp } from "./tratamento-fotos.mjs"

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const origem = path.join(raiz, "assets-origem", "fotos-servicos")
const saida = path.join(raiz, "public", "images", "servicos")

try {
  fs.mkdirSync(saida, { recursive: true })
  const alvos = process.argv.slice(2)
  const jsonPath = path.join(raiz, "lib", "fotos-blur.json")
  const existente = alvos.length && fs.existsSync(jsonPath) ? JSON.parse(fs.readFileSync(jsonPath, "utf8")) : { blur: {}, meta: {} }
  const blur = { ...existente.blur }
  const meta = { ...existente.meta }
  let total = 0
  for (const foto of FOTOS.filter((f) => alvos.length === 0 || alvos.includes(f.slug))) {
    const { buffer, width, height } = await processar(foto, origem, "final")
    const webp = await paraWebp(buffer, foto)
    fs.writeFileSync(path.join(saida, `${foto.slug}.webp`), webp)
    const mini = await sharp(buffer).resize(16).blur(0.5).jpeg({ quality: 50 }).toBuffer()
    blur[foto.slug] = `data:image/jpeg;base64,${mini.toString("base64")}`
    meta[foto.slug] = { width, height }
    total += webp.length
    console.log(`${foto.slug}: ${width}x${height} ${(webp.length / 1024).toFixed(1)} KB`)
    if (webp.length > 250 * 1024) throw new Error(`${foto.slug} passou de 250 KB`)
  }
  fs.writeFileSync(path.join(raiz, "lib", "fotos-blur.json"), JSON.stringify({ blur, meta }, null, 2) + "\n")
  console.log(`total: ${(total / 1024).toFixed(1)} KB`)
  console.log("OK: fotos preparadas")
} catch (e) {
  console.log(`ERRO: ${e.message}`)
  process.exit(1)
}
