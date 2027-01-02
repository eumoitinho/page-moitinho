import type { LocalizedText } from "@/types/portfolio"

interface Shot {
  src: string
  width: number
  height: number
}

export interface PanelTab {
  id: string
  label: LocalizedText
  shot: Shot
  /** The dashboard's own phone layout, when it has one. */
  phone?: Shot
  /** Center of this tab's item in the sidebar drawn in the screenshots, in % of the image width. */
  navY: number
}

export interface HousePanel {
  id: string
  name: string
  /** Sidebar width and item height, in % of the image width. */
  nav: { width: number; item: number }
  tabs: PanelTab[]
}

/** Full screenshots of the two Home Assistant dashboards. Plates, Wi-Fi names and relatives' names are covered. */
export const HOUSE_PANELS: HousePanel[] = [
  {
    id: "moitinho",
    name: "Moitinho",
    nav: { width: 13, item: 3.4 },
    tabs: [
      {
        id: "inicio",
        label: { en: "Home", pt: "Início" },
        shot: { src: "/lab/painel/m-inicio.webp", width: 2400, height: 3456 },
        phone: { src: "/lab/painel/f-inicio.webp", width: 754, height: 5168 },
        navY: 13.23,
      },
      {
        id: "comodos",
        label: { en: "Rooms", pt: "Cômodos" },
        shot: { src: "/lab/painel/m-comodos.webp", width: 2400, height: 1253 },
        phone: { src: "/lab/painel/f-comodos.webp", width: 754, height: 1904 },
        navY: 16.76,
      },
      {
        id: "aparelhos",
        label: { en: "Devices", pt: "Aparelhos" },
        shot: { src: "/lab/painel/m-aparelhos.webp", width: 1512, height: 4961 },
        phone: { src: "/lab/painel/f-aparelhos.webp", width: 754, height: 9078 },
        navY: 20.30,
      },
      {
        id: "mapa",
        label: { en: "Map", pt: "Mapa" },
        shot: { src: "/lab/painel/m-mapa.webp", width: 2400, height: 1253 },
        phone: { src: "/lab/painel/f-mapa.webp", width: 754, height: 1636 },
        navY: 23.83,
      },
      {
        id: "rede",
        label: { en: "Network", pt: "Rede" },
        shot: { src: "/lab/painel/m-rede.webp", width: 1512, height: 2842 },
        navY: 27.37,
      },
      {
        id: "energia",
        label: { en: "Energy", pt: "Energia" },
        shot: { src: "/lab/painel/m-energia.webp", width: 1512, height: 2947 },
        phone: { src: "/lab/painel/f-energia.webp", width: 754, height: 6250 },
        navY: 30.90,
      },
      {
        id: "relogio",
        label: { en: "Clock", pt: "Relógio" },
        shot: { src: "/lab/painel/m-relogio.webp", width: 1512, height: 1309 },
        phone: { src: "/lab/painel/f-relogio.webp", width: 754, height: 2733 },
        navY: 34.44,
      },
    ],
  },
  {
    id: "casa",
    name: "Painel Casa",
    nav: { width: 19, item: 3 },
    tabs: [
      {
        id: "minha-casa",
        label: { en: "My home", pt: "Minha Casa" },
        shot: { src: "/lab/painel/c-minha-casa.webp", width: 1512, height: 2823 },
        navY: 6.46,
      },
      {
        id: "clima",
        label: { en: "Climate", pt: "Clima" },
        shot: { src: "/lab/painel/c-clima.webp", width: 1124, height: 791 },
        navY: 12.92,
      },
      {
        id: "luzes",
        label: { en: "Lights", pt: "Luzes" },
        shot: { src: "/lab/painel/c-luzes.webp", width: 1512, height: 1903 },
        navY: 16.04,
      },
      {
        id: "tv",
        label: { en: "TV and sound", pt: "TV e som" },
        shot: { src: "/lab/painel/c-tv.webp", width: 1124, height: 791 },
        navY: 19.17,
      },
      {
        id: "gatos",
        label: { en: "Cats", pt: "Gatos" },
        shot: { src: "/lab/painel/c-gatos.webp", width: 494, height: 3765 },
        navY: 22.29,
      },
      {
        id: "relogio",
        label: { en: "Clock", pt: "Relógio" },
        shot: { src: "/lab/painel/c-relogio.webp", width: 1512, height: 1452 },
        navY: 25.42,
      },
      {
        id: "energia",
        label: { en: "Energy", pt: "Energia" },
        shot: { src: "/lab/painel/c-energia.webp", width: 494, height: 3499 },
        navY: 28.54,
      },
      {
        id: "garagem",
        label: { en: "Garage", pt: "Garagem" },
        shot: { src: "/lab/painel/c-garagem.webp", width: 1124, height: 791 },
        navY: 35.00,
      },
      {
        id: "sala",
        label: { en: "Living room", pt: "Sala" },
        shot: { src: "/lab/painel/c-sala.webp", width: 1124, height: 791 },
        navY: 38.12,
      },
      {
        id: "escritorio",
        label: { en: "Office", pt: "Escritório" },
        shot: { src: "/lab/painel/c-escritorio.webp", width: 1124, height: 791 },
        navY: 41.25,
      },
      {
        id: "joao",
        label: { en: "João's room", pt: "Quarto João" },
        shot: { src: "/lab/painel/c-joao.webp", width: 1124, height: 791 },
        navY: 44.38,
      },
      {
        id: "casal",
        label: { en: "Main bedroom", pt: "Quarto Casal" },
        shot: { src: "/lab/painel/c-casal.webp", width: 1124, height: 791 },
        navY: 47.50,
      },
      {
        id: "frente",
        label: { en: "Front", pt: "Frente" },
        shot: { src: "/lab/painel/c-frente.webp", width: 1124, height: 791 },
        navY: 50.62,
      },
      {
        id: "lazer",
        label: { en: "Leisure area", pt: "Área de lazer" },
        shot: { src: "/lab/painel/c-lazer.webp", width: 1124, height: 791 },
        navY: 53.75,
      },
      {
        id: "externos",
        label: { en: "Side passages", pt: "Corredores externos" },
        shot: { src: "/lab/painel/c-externos.webp", width: 1124, height: 791 },
        navY: 56.88,
      },
      {
        id: "corredor",
        label: { en: "Hallway", pt: "Corredor" },
        shot: { src: "/lab/painel/c-corredor.webp", width: 1124, height: 791 },
        navY: 60.00,
      },
      {
        id: "mais",
        label: { en: "More", pt: "Mais" },
        shot: { src: "/lab/painel/c-mais.webp", width: 1512, height: 1225 },
        navY: 66.35,
      },
    ],
  },
]
