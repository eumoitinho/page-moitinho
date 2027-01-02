"use client"

import type React from "react"
import Image from "next/image"
import { useLanguage } from "@/contexts/language-context"
import { ClipReveal, MaskLines, Reveal } from "@/components/motion/primitives"

/* Personal page — the text is João's own. */
const P = [
  { en: "I'm 25 years old and I still haven't gotten used to hearing people call me by my first name. Hearing \"Hey, João\" or worse, \"João Vitor\" feels strange to me. That's because my last name is Moitinho, and it's just more convenient to go by that since there are so many Joãos out there. At the agency where I worked alone, there were four of us. The João who arrived first got to keep the first name. The rest of us were simply Moitinho, Guilherme, and Eduardo.", pt: "Tenho 25 anos e ainda não me acostumei a ouvir as pessoas me chamarem pelo nome. Ouvir \"E aí, João\" ou pior, \"João Vitor\" me causa uma estranheza. Isso porque meu sobrenome é Moitinho, e acaba sendo mais conveniente ser chamado assim, já que existem muitos Joãos por aí. Só na agência em que trabalhei, éramos quatro. O João que chegou primeiro levava a alcunha de ser chamado pelo nome. Nós, os outros três, éramos apenas Moitinho, Guilherme e Eduardo." },
  { en: "I love looking up at the sky at night. Lately, I've been spending good minutes with my dad spotting Starlink satellites. He gets happy when he sees one and lets me know. Sweet.", pt: "Gosto muito de olhar pro céu à noite. Tenho dedicado bons minutos com meu pai para observar os satélites da Starlink. Ele fica feliz quando avista um e me avisa. Fofo." },
  { en: "I dedicated this space to talk about analog things, away from technology. To express myself and encourage myself to live good moments with my parents, siblings, and friends, and to have done all of that far from this screen where I write this, and where you read it too.", pt: "Dediquei esse espaço para falar de coisas analógicas, sem tecnologia. Para poder expressar e me encorajar a viver momentos legais com meus pais, irmãos e amigos e poder ter feito isso longe desse ambiente onde eu escrevo isso, e onde você também lê." },
  { en: "Don't mistake this desire for discouragement with my profession. I love what I do, but precisely because everything I mentioned above is my purpose. Without it, I wouldn't love anything at all.", pt: "Não confunda esse desejo com desânimo pela minha profissão. Eu amo o que faço, mas justamente porque tenho tudo que disse acima como propósito. Sem isso, eu não amaria nada." },
  { en: "I'm very analytical, but also sentimental. I try to combine reason and emotion. My engineer side makes decisions based on optimization, performance, efficiency, and output. My emotional side can be the complete opposite of that.", pt: "Sou muito analítico, mas também sentimental. Tento combinar razão e emoção. Meu lado engenheiro toma decisões baseadas em otimização, performance, economia e rendimento. Já o lado emotivo pode ser totalmente o contrário disso." },
  { en: "I carry my passions close to my chest, sometimes when she asks for affection and lies on top of me, and sometimes when she wants to play fetch and jumps up with her paws on my chest. Those are, respectively, Lola (11 years old) and Ágata (2 years old). And now with the presence of Frederico (1 year old) and Filó, the newest member. I love you all.", pt: "Levo minhas paixões no peito às vezes quando pede carinho e deita em cima de mim, e às vezes quando quer brincar de bolinha e pula alto com as patas no meu peito. Essas são, respectivamente, Lola (11 anos) e Ágata (2 anos). E agora com a presença do Frederico (1 ano) e da Filó, a nova integrante. Eu amo vocês." },
  { en: "Close to my chest, but also in my mind, because they are part of the purpose. My family.", pt: "Levo no peito, mas também na cabeça, pois fazem parte do propósito. Minha família." },
  { en: "Elisa is my girlfriend and part of my journey. She inspires me, gives me confidence and makes me feel capable of achieving anything.", pt: "A Elisa é minha namorada e faz parte da minha trajetória. Ela me inspira, me dá confiança e me faz sentir capaz de realizar qualquer coisa." },
]

const HALF = "(min-width: 768px) 45vw, 100vw"

function Photo({ src, alt, caption, className = "", aspect = "aspect-[4/3]", sizes }: { src: string; alt: string; caption?: string; className?: string; aspect?: string; sizes: string }) {
  return (
    <figure className={className}>
      <ClipReveal>
        <div className={`relative ${aspect} overflow-hidden bg-paper-2`}>
          <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
        </div>
      </ClipReveal>
      {caption && <figcaption className="label mt-2 text-ink-3">{caption}</figcaption>}
    </figure>
  )
}

/** Everyone on this page gets the same treatment: the name first, then the photos. */
function Name({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="headline mb-[var(--space-sm)] text-[length:var(--step-3)]">
      {children}
    </h2>
  )
}

function Para({ i, className = "" }: { i: number; className?: string }) {
  const { locale } = useLanguage()
  return (
    <Reveal className={className}>
      <p className="text-[length:var(--step-1)] leading-[1.5] tracking-[-0.012em]">{P[i][locale]}</p>
    </Reveal>
  )
}

export function BioView() {
  const { locale } = useLanguage()
  const sky = locale === "en" ? "Looking at the night sky" : "Olhando o céu à noite"
  const t = (en: string, pt: string) => (locale === "en" ? en : pt)

  return (
    <article className="shell pb-[var(--space-xl)] pt-[calc(3.5rem+var(--space-lg))]">
      <p className="label mb-[var(--space-md)] text-ink-3">Bio</p>
      <h1 className="display text-[length:var(--step-4)]">
        <MaskLines lines={["Moitinho,", locale === "en" ? "not João." : "não João."]} />
      </h1>

      <div className="grid-12 mt-[var(--space-lg)] gap-y-[var(--space-md)]">
        <Para i={0} className="col-span-4 md:col-span-6 lg:col-span-6 lg:col-start-4" />
        <Para i={1} className="col-span-4 md:col-span-6 lg:col-span-6 lg:col-start-4" />
        <Photo src="/bio-sky.jpg" alt={sky} caption={sky} className="col-span-4 md:col-span-8 lg:col-span-10 lg:col-start-2" aspect="aspect-[16/9]" sizes="(min-width: 1024px) 80vw, 100vw" />
        <Para i={2} className="col-span-4 md:col-span-6 lg:col-span-5 lg:col-start-2" />
        <Para i={3} className="col-span-4 md:col-span-6 lg:col-span-5 lg:col-start-7 lg:mt-[var(--space-lg)]" />
        <Para i={4} className="col-span-4 md:col-span-6 lg:col-span-6 lg:col-start-4" />
        <Para i={5} className="col-span-4 md:col-span-6 lg:col-span-6 lg:col-start-4" />
      </div>

      <div className="grid-12 mt-[var(--space-lg)] gap-y-[var(--space-lg)]">
        <section aria-labelledby="lola" className="col-span-4 md:col-span-4 lg:col-span-5 lg:col-start-2">
          <Name id="lola">Lola</Name>
          <Photo src="/bio-agata.jpg" alt={t("Lola and me asleep", "Lola e eu dormindo")} aspect="aspect-square" sizes={HALF} />
        </section>
        <section aria-labelledby="agata" className="col-span-4 md:col-span-4 lg:col-span-5">
          <Name id="agata">Ágata</Name>
          <Photo src="/bio-lola.jpg" alt="Ágata" aspect="aspect-square" sizes={HALF} />
        </section>
        <section aria-labelledby="fred" className="col-span-4 md:col-span-8 lg:col-span-10 lg:col-start-2">
          <Name id="fred">Fred</Name>
          <div className="grid grid-cols-2 gap-[var(--gutter)]">
            <Photo src="/bio-dogs.jpg" alt={t("Fred as a kitten", "Fred ainda neném")} caption={t("As a baby", "Neném")} aspect="aspect-square" sizes={HALF} />
            <Photo src="/bio-fred.webp" alt={t("Fred at 1 year old", "Fred com 1 ano")} caption={t("Now, 1 year old", "Agora, com 1 ano")} aspect="aspect-square" sizes={HALF} />
          </div>
        </section>
        <section aria-labelledby="filo" className="col-span-4 md:col-span-8 lg:col-span-10 lg:col-start-2">
          <Name id="filo">Filó</Name>
          <div className="grid grid-cols-2 gap-[var(--gutter)]">
            <Photo src="/bio-filo.webp" alt={t("Filó hugging her toys", "Filó abraçada nos brinquedos")} caption={t("The newest member", "A nova integrante")} aspect="aspect-square" sizes={HALF} />
            <Photo src="/bio-agata-filo.webp" alt={t("Ágata and Filó in a box", "Ágata e Filó na caixa")} caption={t("With Ágata", "Com a Ágata")} aspect="aspect-square" sizes={HALF} />
          </div>
        </section>
      </div>

      <section aria-labelledby="family" className="grid-12 mt-[var(--space-xl)] items-end gap-y-[var(--space-md)]">
        <Photo src="/bio-family.jpg" alt={t("My family", "Minha família")} className="col-span-4 md:col-span-4 lg:order-2 lg:col-span-5" aspect="aspect-[12/11]" sizes={HALF} />
        <div className="col-span-4 md:col-span-4 lg:order-1 lg:col-span-5 lg:col-start-2">
          <Name id="family">{t("Cícero, Kátia, Marina, Judite and Bruno", "Cícero, Kátia, Marina, Judite e Bruno")}</Name>
          <Para i={6} />
        </div>
      </section>

      <section aria-labelledby="elisa" className="grid-12 mt-[var(--space-xl)] items-end gap-y-[var(--space-md)]">
        <Photo src="/bio-elisa.webp" alt={t("Elisa and me", "Elisa e eu")} className="col-span-4 md:col-span-4 lg:col-span-5 lg:col-start-2" aspect="aspect-[4/5]" sizes={HALF} />
        <div className="col-span-4 md:col-span-4 lg:col-span-5 lg:col-start-7">
          <Name id="elisa">Elisa</Name>
          <Para i={7} />
        </div>
      </section>
    </article>
  )
}
