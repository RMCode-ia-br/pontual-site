export const WHATSAPP_NUMBER = "5522997153916"

export const PHONE_DISPLAY = "+55 22 99715-3916"

export const PHONE_LINK = "tel:+5522997153916"

// Link único do WhatsApp (mensagem padrão), usado por todos os botões. Não decodificar nem reordenar.
export const WHATSAPP_LINK =
  "https://api.whatsapp.com/send/?phone=5522997153916&text=Ol%C3%A1%21+Gostaria+de+solicitar+um+or%C3%A7amento+com+a+Pontual.&type=phone_number&app_absent=0"

// Só para botões com mensagem própria: mesmo formato de endereço, mesmo número, outra mensagem.
export const whatsappLinkComMensagem = (message: string) =>
  `https://api.whatsapp.com/send/?${new URLSearchParams({ phone: WHATSAPP_NUMBER, text: message, type: "phone_number", app_absent: "0" })}`

export const INSTAGRAM_URL = "https://instagram.com/pontualmacae"

export const ADDRESS = "Rua Eleosina Pereira de Queirós Mattoso, 195 - Sol e Mar, Macaé - RJ"

export const MAP_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`

export const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`

export const NAV_LINKS = [
  { href: "#servicos", label: "Serviços" },
  { href: "#portfolio", label: "Galeria" },
  { href: "#sobre", label: "Sobre Nós" },
  { href: "#contato", label: "Contato" },
]
