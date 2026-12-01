// Tratamento das fotos de servicos. Sem IA: apenas operacoes classicas do sharp.
import sharp from "sharp"

export const FOTOS = [
  { slug: "box-de-banheiro", arquivo: "box-de-banheiro.jpg", baixaRes: true, largura: 1080 },
  { slug: "fechamento-de-porta", arquivo: "fechamento-de-porta.webp", largura: 960 },
  { slug: "fechamento-interno", arquivo: "fechamento-interno.webp", largura: 960 },
  { slug: "guarda-corpo", arquivo: "guarda-corpo.jpg", baixaRes: true, largura: 880 },
  { slug: "fachada-vidro", arquivo: "fachada-vidro.webp", largura: 960 },
  // faixa de marca de fornecedor no topo (~162 px + sombra): recorte de 180 px
  { slug: "porta-de-correr", arquivo: "porta-de-correr.webp", recorteTopo: 180, largura: 960 },
  // Fotos 4:5 já tratadas (1080x1350): só redimensiona e converte, sem reaplicar a correção de cor.
  { slug: "fachada-vidro-fixo", arquivo: "fachada-vidro-fixo.jpg", largura: 960, jaTratada: true },
  { slug: "vitrines-vidro", arquivo: "vitrines-vidro.jpg", largura: 960, jaTratada: true },
  { slug: "portas-de-vidro", arquivo: "portas-de-vidro.jpg", largura: 960, jaTratada: true },
]

export const PARAMS = {
  contraste: 1.05,
  saturacao: 1.04,
  median: 3,
  sharpen: { sigma: 0.9, m1: 0.5, m2: 1.5 },
  grao: { sigma: 12 },
  qualidadeGrande: 80,
  qualidadeBaixa: 82,
}

// Classificacao leve igual para todas (contraste +5% em torno do cinza medio, saturacao +4%).
function classificar(img) {
  return img
    .linear(PARAMS.contraste, 128 * (1 - PARAMS.contraste))
    .modulate({ saturation: PARAMS.saturacao })
}

async function grao(w, h) {
  const ruido = await sharp({
    create: { width: w, height: h, channels: 1, noise: { type: "gaussian", mean: 128, sigma: PARAMS.grao.sigma } },
  })
    .toColourspace("b-w")
    .png()
    .toBuffer()
  return sharp(ruido).toColourspace("srgb").png().toBuffer()
}

// Retorna buffer PNG base (apos EXIF, sRGB, recorte) sem metadados.
async function base(foto, origemDir) {
  let img = sharp(`${origemDir}/${foto.arquivo}`).rotate().toColourspace("srgb")
  if (foto.recorteTopo) {
    const m = await sharp(`${origemDir}/${foto.arquivo}`).rotate().metadata()
    img = sharp(await img.extract({ left: 0, top: foto.recorteTopo, width: m.width, height: m.height - foto.recorteTopo }).png().toBuffer())
  }
  return img.png().toBuffer()
}

/**
 * etapa: "ingenua" (so ampliar, bilinear) | "leve" (sem grao) | "final"
 * Retorna { buffer(png), width, height }.
 */
export async function processar(foto, origemDir, etapa = "final") {
  const src = await base(foto, origemDir)
  const meta = await sharp(src).metadata()
  const alvoW = foto.baixaRes ? foto.largura : Math.min(foto.largura, meta.width)
  const alvoH = Math.round((meta.height * alvoW) / meta.width)

  if (etapa === "ingenua") {
    const buf = await sharp(src).resize(alvoW, alvoH, { kernel: "linear" }).png().toBuffer()
    return { buffer: buf, width: alvoW, height: alvoH }
  }

  let img = sharp(src)
  if (foto.baixaRes) img = sharp(await img.median(PARAMS.median).png().toBuffer())
  img = sharp(await img.resize(alvoW, alvoH, { kernel: "lanczos3" }).png().toBuffer())
  if (!foto.jaTratada) img = classificar(img)
  if (foto.baixaRes) img = img.sharpen(PARAMS.sharpen)
  let buf = await img.png().toBuffer()
  if (foto.baixaRes && etapa === "final") {
    buf = await sharp(buf)
      .composite([{ input: await grao(alvoW, alvoH), blend: "soft-light" }])
      .png()
      .toBuffer()
  }
  return { buffer: buf, width: alvoW, height: alvoH }
}

// WebP sem metadados (sharp ja remove por padrao).
export async function paraWebp(buffer, foto) {
  return sharp(buffer)
    .webp({ quality: foto.baixaRes ? PARAMS.qualidadeBaixa : PARAMS.qualidadeGrande })
    .toBuffer()
}
