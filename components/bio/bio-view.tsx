"use client"

import type React from "react"
import Image from "next/image"
import Link from "next/link"
import { useLanguage } from "@/contexts/language-context"
import { c } from "@/lib/copy"
import { SwapArrow } from "@/components/ui-icons"
import { MaskLines, Reveal } from "@/components/motion/primitives"

/* Personal page — the text is João's own. */
const P = [
  { en: "I'm 26 years old and I still haven't gotten used to hearing people call me by my first name. Hearing \"Hey, João\" or worse, \"João Vitor\" feels strange to me. That's because my last name is Moitinho, and it's just more convenient to go by that since there are so many Joãos out there. At the agency where I worked alone, there were four of us. The João who arrived first got to keep the first name. The rest of us were simply Moitinho, Guilherme, and Eduardo.", pt: "Tenho 26 anos e ainda não me acostumei a ouvir as pessoas me chamarem pelo nome. Ouvir \"E aí, João\" ou pior, \"João Vitor\" me causa uma estranheza. Isso porque meu sobrenome é Moitinho, e acaba sendo mais conveniente ser chamado assim, já que existem muitos Joãos por aí. Só na agência em que trabalhei, éramos quatro. O João que chegou primeiro levava a alcunha de ser chamado pelo nome. Nós, os outros três, éramos apenas Moitinho, Guilherme e Eduardo." },
  { en: "I love looking up at the sky at night. Lately, I've been spending good minutes with my dad spotting Starlink satellites. He gets happy when he sees one and lets me know. Sweet.", pt: "Gosto muito de olhar pro céu à noite. Tenho dedicado bons minutos com meu pai para observar os satélites da Starlink. Ele fica feliz quando avista um e me avisa. Fofo." },
  { en: "I dedicated this space to talk about analog things, away from technology. To express myself and encourage myself to live good moments with my parents, siblings, and friends, and to have done all of that far from this screen where I write this, and where you read it too.", pt: "Dediquei esse espaço para falar de coisas analógicas, sem tecnologia. Para poder expressar e me encorajar a viver momentos legais com meus pais, irmãos e amigos e poder ter feito isso longe desse ambiente onde eu escrevo isso, e onde você também lê." },
  { en: "Don't mistake this desire for discouragement with my profession. I love what I do, but precisely because everything I mentioned above is my purpose. Without it, I wouldn't love anything at all.", pt: "Não confunda esse desejo com desânimo pela minha profissão. Eu amo o que faço, mas justamente porque tenho tudo que disse acima como propósito. Sem isso, eu não amaria nada." },
  { en: "I'm very analytical, but also sentimental. I try to combine reason and emotion. My engineer side makes decisions based on optimization, performance, efficiency, and output. My emotional side can be the complete opposite of that.", pt: "Sou muito analítico, mas também sentimental. Tento combinar razão e emoção. Meu lado engenheiro toma decisões baseadas em otimização, performance, economia e rendimento. Já o lado emotivo pode ser totalmente o contrário disso." },
  { en: "I carry my passions close to my chest, sometimes when she asks for affection and lies on top of me, and sometimes when she wants to play fetch and jumps up with her paws on my chest. Those are, respectively, Lola (12 years old) and Ágata (2 years old).", pt: "Levo minhas paixões no peito às vezes quando pede carinho e deita em cima de mim, e às vezes quando quer brincar de bolinha e pula alto com as patas no meu peito. Essas são, respectivamente, Lola (12 anos) e Ágata (2 anos)." },
  { en: "And now with the presence of Frederico (1 year old) and Filó, the newest member. I love you all.", pt: "E agora com a presença do Frederico (1 ano) e da Filó, a nova integrante. Eu amo vocês." },
  { en: "Close to my chest, but also in my mind, because they are part of the purpose. They are Cícero, Kátia, Marina, Judite and Bruno. My family.", pt: "Levo no peito, mas também na cabeça, pois fazem parte do propósito. São eles: Cícero, Kátia, Marina, Judite e Bruno. Minha família." },
  { en: "Elisa is my girlfriend and part of my journey. She inspires me, gives me confidence and makes me feel capable of achieving anything.", pt: "A Elisa é minha namorada e faz parte da minha trajetória. Ela me inspira, me dá confiança e me faz sentir capaz de realizar qualquer coisa." },
]

/* Everyone he names gets the same highlight, wherever the name falls in the text. */
const NAMES = /(Lola|Ágata|Frederico|Filó|Cícero|Kátia|Marina|Judite|Bruno|Elisa)/

function Para({ i, children }: { i: number; children?: React.ReactNode }) {
  const { locale } = useLanguage()
  return (
    <Reveal className="flow-root">
      {children}
      <p className="text-[length:var(--step-1)] leading-[1.5] tracking-[-0.012em]">
        {P[i][locale].split(NAMES).map((part, n) => (n % 2 ? <strong key={n} className="headline text-[1.3em] leading-none">{part}</strong> : part))}
      </p>
    </Reveal>
  )
}

function Photo({ src, alt, caption, className = "", aspect = "aspect-[3/4]" }: { src: string; alt: string; caption?: string; className?: string; aspect?: string }) {
  return (
    <figure className={className}>
      <div className={`relative ${aspect} overflow-hidden bg-paper-2`}>
        <Image src={src} alt={alt} fill sizes="(min-width: 768px) 17rem, 45vw" className="object-cover" />
      </div>
      {caption && <figcaption className="label mt-2 text-ink-3">{caption}</figcaption>}
    </figure>
  )
}

const RIGHT = "float-right mb-2 ml-5 mt-1.5 md:ml-8"
const LEFT = "float-left mb-2 mr-5 mt-1.5 md:mr-8"

export function BioView() {
  const { locale } = useLanguage()
  const t = (en: string, pt: string) => (locale === "en" ? en : pt)

  return (
    <article className="shell pb-[var(--space-xl)] pt-[calc(3.5rem+var(--space-lg))]">
      <p className="label mb-[var(--space-md)] text-ink-3">{c("personal", locale)}</p>
      <h1 className="display text-[length:var(--step-4)]">
        <MaskLines lines={["Moitinho,", locale === "en" ? "not João." : "não João."]} />
      </h1>

      <div className="mx-auto mt-[var(--space-lg)] max-w-[46rem] space-y-[var(--space-md)]">
        <Para i={0} />
        <Para i={1}>
          <Photo src="/bio-sky.jpg" alt={t("The night sky", "O céu à noite")} className={`${RIGHT} w-[38%] md:w-40`} aspect="aspect-square" />
        </Para>
        <Para i={2} />
        <Para i={3} />
        <Para i={4} />
        <Para i={5}>
          <div className="mb-4 grid grid-cols-2 gap-3 md:float-right md:mb-2 md:ml-8 md:mt-1.5 md:w-[21rem]">
            <Photo src="/bio-agata.jpg" alt={t("Lola and me asleep", "Lola e eu dormindo")} caption="Lola" />
            <Photo src="/bio-lola.jpg" alt="Ágata" caption="Ágata" />
          </div>
        </Para>
        <div className="space-y-4">
          <Para i={6} />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <Photo src="/bio-dogs.jpg" alt={t("Fred as a kitten", "Fred ainda neném")} caption={t("Fred, as a baby", "Fred neném")} />
            <Photo src="/bio-fred.webp" alt={t("Fred at 1 year old", "Fred com 1 ano")} caption={t("Fred, now", "Fred agora")} />
            <Photo src="/bio-filo.webp" alt={t("Filó hugging her toys", "Filó abraçada nos brinquedos")} caption="Filó" />
            <Photo src="/bio-agata-filo.webp" alt={t("Ágata and Filó in a box", "Ágata e Filó na caixa")} caption={t("Ágata and Filó", "Ágata e Filó")} />
          </div>
        </div>
        <Para i={7}>
          <Photo src="/bio-family.jpg" alt={t("My family", "Minha família")} className={`${RIGHT} w-[46%] md:w-56`} aspect="aspect-[12/11]" />
        </Para>
        <Para i={8}>
          <Photo src="/bio-elisa.webp" alt={t("Elisa and me", "Elisa e eu")} className={`${LEFT} w-[42%] md:w-44`} aspect="aspect-[4/5]" />
        </Para>
        <p className="border-t border-line pt-4 text-ink-2">
          {c("toCareer", locale)}{" "}
          <Link href="/about" className="group inline-flex min-h-11 items-center gap-2 font-medium text-ink">
            <span className="link-draw">{c("aboutResume", locale)}</span>
            <SwapArrow dir="right" />
          </Link>
        </p>
      </div>
    </article>
  )
}
