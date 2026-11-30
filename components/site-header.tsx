"use client"

import { useEffect, useState } from "react"
import { Menu, MessageCircle, X } from "lucide-react"
import { Logo } from "@/components/logo"
import { buttonVariants } from "@/components/ui/button"
import { NAV_LINKS, WHATSAPP_LINK } from "@/lib/site"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [ativo, setAtivo] = useState<string | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Seção atual: a que cruza uma faixa fina no meio da tela (sem biblioteca; só observa, não mexe na rolagem).
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1))
    const noMeio = new Map<string, boolean>()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => noMeio.set(e.target.id, e.isIntersecting))
        setAtivo(ids.find((id) => noMeio.get(id)) ?? null)
      },
      { rootMargin: "-45% 0px -50% 0px" },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-colors duration-300",
        scrolled || open ? "border-border bg-background/85 backdrop-blur-md" : "border-transparent bg-background",
      )}
    >
      {/* Sombra suave que aparece ao rolar (só opacity). */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 -z-10 shadow-[0_10px_24px_-14px_rgb(0_0_0/0.35)] transition-opacity duration-300 motion-reduce:transition-none",
          scrolled || open ? "opacity-100" : "opacity-0",
        )}
      />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:h-20 md:px-6">
        <a href="#inicio" aria-label="Pontual - página inicial">
          <Logo />
        </a>

        <nav aria-label="Navegação principal" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={ativo === link.href.slice(1) ? "location" : undefined}
                  className="link-sublinhado text-sm font-medium text-muted-foreground transition-colors hover:text-foreground aria-[current=location]:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants(), "btn-flutuante hidden h-10 gap-2 px-4 sm:inline-flex")}
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Solicitar Orçamento
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex size-10 items-center justify-center rounded-md text-foreground hover:bg-muted md:hidden"
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            <span className="sr-only">{open ? "Fechar menu" : "Abrir menu"}</span>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Navegação móvel" className="border-t border-border md:hidden">
          <ul className="flex flex-col px-4 py-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={ativo === link.href.slice(1) ? "location" : undefined}
                  className="block py-3 text-base font-medium text-foreground aria-[current=location]:text-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2 pb-1">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants(), "btn-flutuante h-11 w-full gap-2")}
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Solicitar Orçamento
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
