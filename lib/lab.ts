import type { LocalizedText } from "@/types/portfolio"

export interface LabImage {
  src: string
  /** Silent loop; `src` is then its poster. */
  video?: string
  width: number
  height: number
  /** `half` images sit two per row. */
  half?: boolean
  caption: LocalizedText
}

/** Home automation hobby projects shown on /lab. Keep statuses honest; leave out the address, passwords, Wi-Fi names and other people's faces or plates. */
export interface LabProject {
  id: string
  title: LocalizedText
  status: LocalizedText
  body: { en: string[]; pt: string[] }
  parts: string[]
  images: LabImage[]
}

/** Real automations from the house. */
export const LAB_ROUTINES: LocalizedText[] = [
  { en: "When someone rings, AI describes who is at the gate and the photo lands on my phone.", pt: "Quando a campainha toca, uma IA descreve quem está no portão e a foto chega no celular." },
  { en: "When the solar panels stop for the day, the lights come on. At sunrise they go off.", pt: "Quando as placas solares param no fim do dia, as luzes acendem. No nascer do sol, apagam." },
  { en: "When the TV turns off, the strip behind it goes back to a warm light.", pt: "Quando a TV desliga, a fita atrás dela volta para uma luz quente." },
  { en: "Late at night, if something was left on, my phone asks whether to turn it off.", pt: "Tarde da noite, se algo ficou ligado, o celular pergunta se é para desligar." },
  { en: "While the 3D printer runs, a single notification follows its progress.", pt: "Enquanto a impressora 3D trabalha, um único aviso acompanha o progresso." },
  { en: "When the assistant listens, thinks or speaks, the clock makes the face.", pt: "Quando o assistente ouve, pensa ou fala, o relógio faz a cara." },
]

export const LAB_PROJECTS: LabProject[] = [
  {
    id: "litter-box",
    title: { en: "Self-cleaning litter box", pt: "Caixa de areia automática" },
    status: { en: "Prototype, in testing", pt: "Protótipo, em teste" },
    body: {
      en: [
        "A rake crosses the box on two toothed rails, driven by a stepper motor, and climbs a ramp at the end to drop the waste into a bin. Four load cells weigh the whole box, so the firmware knows when a cat is inside. If the weight changes, the scale stops answering or the Wi-Fi drops, the carriage stops.",
        "It took several rejected mechanisms to get here. The carriage already completes the straight run. On the ramp, the motor side climbed while the other side jammed, and that is what the new rail design tries to solve.",
      ],
      pt: [
        "Um pente atravessa a caixa sobre dois trilhos dentados, levado por um motor de passo, e sobe uma rampa no fim para despejar a sujeira na lixeira. Quatro células de carga pesam a caixa inteira, e é assim que o firmware sabe se tem gato dentro. Se o peso muda, a balança para de responder ou o Wi-Fi cai, o carrinho para.",
        "Foram vários mecanismos descartados até chegar neste. O carrinho já completa o trecho reto. Na rampa, o lado do motor subia e o outro travava, e é isso que o novo desenho dos trilhos tenta resolver.",
      ],
    },
    parts: ["ESP32-C3", "ESPHome", "NEMA 17", "A4988", "HX711", "PETG"],
    images: [
      {
        src: "/lab/litter-first-45.webp",
        width: 1280,
        height: 1600,
        caption: { en: "An earlier version, with lead screws along the rim. I dropped it because it was fragile.", pt: "Uma versão anterior, com fusos na borda. Descartei porque era frágil." },
      },
      {
        src: "/lab/litter-first-inside-45.webp",
        width: 1280,
        height: 1600,
        half: true,
        caption: { en: "The same version from the front: rake, ramp and grid.", pt: "A mesma versão vista de frente: pente, rampa e grade." },
      },
      {
        src: "/lab/litter-electronics-45.webp",
        width: 1281,
        height: 1600,
        half: true,
        caption: { en: "The electronics in a printed case: ESP32-C3, motor driver and voltage regulator.", pt: "A eletrônica em uma caixa impressa: ESP32-C3, driver do motor e regulador de tensão." },
      },
      {
        src: "/lab/litter-box.webp",
        width: 1492,
        height: 1020,
        caption: { en: "3D model of the latest version: stepper motor on the carriage (1), grid and divider (2), curved rails (3).", pt: "Modelo 3D da versão mais recente: motor de passo no carrinho (1), grade e divisória (2), trilhos curvos (3)." },
      },
    ],
  },
  {
    id: "clock",
    title: { en: "A desk clock that listens", pt: "O relógio que escuta" },
    status: { en: "On my desk, being tuned", pt: "Na minha mesa, em ajuste" },
    body: {
      en: [
        "It started as an ordinary LED clock that lost the time whenever the power went out. I opened it, mapped the board with a multimeter until I understood how the display was wired, and then replaced the electronics with an ESP32-C3, addressable LEDs and a 3D-printed case.",
        "Now the time comes from the internet, and the display works as the face of the voice assistant in my office: it changes while the assistant listens, thinks and speaks. The presence sensor still mistakes the desk for a person, so that part is still being tuned.",
      ],
      pt: [
        "Começou como um relógio de LED comum, que perdia a hora sempre que ficava sem energia. Abri, mapeei a placa com o multímetro até entender como o display era ligado e troquei a eletrônica por um ESP32-C3, LEDs endereçáveis e uma caixa impressa em 3D.",
        "Hoje a hora vem da internet e o display virou o rosto do assistente de voz do escritório: ele muda enquanto o assistente ouve, pensa e fala. O sensor de presença ainda confunde a mesa com uma pessoa, então essa parte ainda está em ajuste.",
      ],
    },
    parts: ["ESP32-C3", "ESPHome", "Home Assistant", "WS2812", "HC-SR04", "PETG"],
    images: [
      {
        src: "/lab/clock-desk.webp",
        width: 1388,
        height: 1041,
        caption: { en: "The clock on my desk, with the distance sensor in front.", pt: "O relógio na minha mesa, com o sensor de distância na frente." },
      },
      {
        src: "/lab/clock-segments.webp",
        width: 1280,
        height: 1600,
        half: true,
        caption: { en: "Testing the digits, lit through the reflector.", pt: "Teste dos dígitos, acesos atrás do refletor." },
      },
      {
        src: "/lab/clock-leds-45.webp",
        width: 1281,
        height: 1600,
        half: true,
        caption: { en: "Strips of addressable LEDs cut and laid out as digits.", pt: "Fita de LEDs endereçáveis cortada e montada em forma de dígitos." },
      },
      {
        src: "/lab/clock-bench.webp",
        width: 1280,
        height: 1600,
        half: true,
        caption: { en: "On the bench: the LED board, the ESP32-C3 and the printed case.", pt: "Na bancada: a placa de LEDs, o ESP32-C3 e a caixa impressa." },
      },
      {
        src: "/lab/clock-face.webp",
        width: 1280,
        height: 1600,
        half: true,
        caption: { en: "The dark front panel, before closing the case.", pt: "O painel escuro da frente, antes de fechar a caixa." },
      },
      {
        src: "/lab/panel-clock.webp",
        width: 1270,
        height: 600,
        caption: { en: "Its screen in the dashboard, where I pick colors, hours and the faces it makes.", pt: "A tela dele no painel, onde escolho as cores, os horários e as caras que ele faz." },
      },
    ],
  },
  {
    id: "feeder",
    title: { en: "Feeder for three cats", pt: "Comedouro para três gatos" },
    status: { en: "In daily use, still being fixed", pt: "Em uso diário, ainda em conserto" },
    body: {
      en: [
        "Three wall dispensers, one per cat, each with a printed auger turned by a microwave-oven turntable motor. A ratchet keeps the auger from turning backwards. Those motors run at a constant speed, so time becomes the dose. The schedule lives on the chip, and an interrupted meal is tried again after a restart.",
        "It has been serving meals since late November and it has an open bug: the chip restarts during meals, while the motors are running or switching off. I suspect electrical noise, and confirming it is the next step.",
      ],
      pt: [
        "Três dispensers de parede, um por gato, cada um com uma rosca impressa girada por um motor de prato de micro-ondas. Uma catraca impede a rosca de voltar. Esses motores giram em velocidade constante, então o tempo vira a dose. Os horários ficam no próprio chip, e uma refeição interrompida é tentada de novo depois de um reinício.",
        "Serve as refeições desde o fim de novembro e tem um defeito em aberto: o chip reinicia durante as refeições, com os motores ligados ou desligando. Suspeito de interferência elétrica, e confirmar isso é o próximo passo.",
      ],
    },
    parts: ["ESP32-C3", "ESPHome", "Home Assistant", "PETG"],
    images: [
      {
        src: "/lab/feeder-wall-45.webp",
        width: 1280,
        height: 1600,
        caption: { en: "Installed on the wall: one dispenser and one bowl per cat, with the control box above.", pt: "Instalado na parede: um dispenser e um pote por gato, com a caixa de controle em cima." },
      },
      {
        src: "/lab/feeder-cat-45.webp",
        width: 1279,
        height: 1600,
        half: true,
        caption: { en: "Dinner is served.", pt: "Refeição servida." },
      },
      {
        src: "/lab/feeder-dispenser-45.webp",
        width: 1280,
        height: 1600,
        half: true,
        caption: { en: "One dispenser before assembly, with the microwave turntable motor.", pt: "Um dispenser antes da montagem, com o motor de prato de micro-ondas." },
      },
      {
        src: "/lab/panel-feeder-full.webp",
        width: 1140,
        height: 836,
        caption: { en: "All six meals in the dashboard: time and doses. The last two are off.", pt: "As seis refeições no painel, com horário e doses. As duas últimas estão desligadas." },
      },
    ],
  },
  {
    id: "gate",
    title: { en: "Gate and doorbell", pt: "Portão e campainha" },
    status: { en: "In daily use, dog sensor in testing", pt: "Em uso diário, sensor da Lola em teste" },
    body: {
      en: [
        "One ESP32 drives the garage gate, and a sensor on the motor confirms it has closed. If it stays open for two minutes, I get a warning. Another ESP32 lives inside the intercom handset and hears the ring through the buzzer. The camera takes a photo, AI describes who is there, and both arrive in the same notification.",
        "Lola, the dog, is part of it too. AI checks the garage through the camera, and the house warns me if the gate opens while she is loose. The sensor on her own little gate still loses its radio link, so that part is in testing.",
      ],
      pt: [
        "Um ESP32 aciona o portão da garagem, e um sensor no motor confirma que ele fechou. Se fica aberto por dois minutos, recebo um aviso. Outro ESP32 mora dentro do monofone do interfone e percebe o toque pelo buzzer. A câmera tira uma foto, uma IA descreve quem está ali e os dois chegam no mesmo aviso.",
        "A Lola, minha cachorra, também entra na conta. Uma IA confere a garagem pela câmera, e a casa me avisa se o portão abrir com ela solta. O sensor do portãozinho dela ainda perde o sinal de rádio, então essa parte está em teste.",
      ],
    },
    parts: ["ESP32-C3", "ESPHome", "Home Assistant", "4N35"],
    images: [
      {
        src: "/lab/panel-gate.webp",
        width: 1334,
        height: 897,
        caption: { en: "The gate camera in the dashboard, warning that Lola is loose.", pt: "A câmera do portão no painel, avisando que a Lola está solta." },
      },
    ],
  },
]

export const LAB_ALSO: { title: LocalizedText; body: LocalizedText; images?: LabImage[] }[] = [
  {
    title: { en: "Light behind the TV", pt: "Luz atrás da TV" },
    body: {
      en: "An LED strip that follows the colors on the screen: HyperHDR reads the picture and an ESP32 running WLED lights the wall. It still drops off often and has to be unplugged. I suspect the voltage sags in bright scenes, not yet confirmed.",
      pt: "Uma fita de LED que acompanha as cores da tela: o HyperHDR lê a imagem e um ESP32 com WLED acende a parede. Ainda cai com frequência e precisa sair da tomada. Suspeito de queda de tensão em cenas claras, ainda sem confirmação.",
    },
    images: [
      {
        src: "/lab/tv-poster.webp",
        video: "/lab/tv.mp4",
        width: 800,
        height: 1000,
        caption: { en: "The wall following the color of each scene.", pt: "A parede acompanhando a cor de cada cena." },
      },
    ],
  },
  {
    title: { en: "Voice assistant", pt: "Assistente de voz" },
    body: {
      en: "A speaker built around an ESP32-S3, with the wake word detected on the chip and Home Assistant doing the rest. It lives in the living room and is still learning to hear over the TV.",
      pt: "Uma caixa de som montada em torno de um ESP32-S3, com a palavra de ativação detectada no próprio chip e o Home Assistant cuidando do resto. Fica na sala e ainda está aprendendo a ouvir com a TV ligada.",
    },
    images: [
      {
        src: "/lab/assistant-test-45.webp",
        width: 720,
        height: 900,
        half: true,
        caption: {
          en: "Testing the light ring before closing the case.",
          pt: "Teste do anel de luz antes de fechar a caixa.",
        },
      },
      {
        src: "/lab/assistant-room-45.webp",
        width: 760,
        height: 950,
        half: true,
        caption: {
          en: "In its place in the living room.",
          pt: "No lugar dela, na sala.",
        },
      },
      {
        src: "/lab/panel-assistant.webp",
        width: 1400,
        height: 1050,
        caption: { en: "Ring color, sounds and microphone, all in the dashboard.", pt: "Cor do anel, sons e microfone, tudo pelo painel." },
      },
    ],
  },
  {
    title: { en: "Air conditioners", pt: "Ares-condicionados" },
    body: {
      en: "Regular units brought into Home Assistant by wire: the ESP32 plugs into the display connector and sends the command straight down the receiver line, with no infrared LED.",
      pt: "Aparelhos comuns levados para o Home Assistant por fio: o ESP32 entra no conector do display e manda o comando direto na linha do receptor, sem LED infravermelho.",
    },
    images: [
      {
        src: "/lab/ac-display-45.webp",
        width: 1280,
        height: 1600,
        half: true,
        caption: {
          en: "The display board, with the ESP32 wired in above it.",
          pt: "A placa do display, com o ESP32 ligado no caminho do fio.",
        },
      },
      {
        src: "/lab/ac-board-45.webp",
        width: 1280,
        height: 1600,
        half: true,
        caption: {
          en: "Another unit, open for the installation.",
          pt: "Outro aparelho, aberto para a instalação.",
        },
      },
      {
        src: "/lab/panel-ac.webp",
        width: 1278,
        height: 364,
        caption: { en: "The same units in the dashboard.", pt: "Os mesmos aparelhos no painel." },
      },
    ],
  },
  {
    title: { en: "The network", pt: "A rede" },
    body: {
      en: "A mini PC with Proxmox runs Home Assistant, Pi-hole and the metrics history. Four Wi-Fi points carry the boards, and a page of its own shows who is connected where, how strong the signal is and what dropped.",
      pt: "Um mini PC com Proxmox roda o Home Assistant, o Pi-hole e o histórico de métricas. Quatro pontos de Wi-Fi atendem as placas, e uma página própria mostra quem está ligado em qual, com que sinal e o que caiu.",
    },
    images: [
      {
        src: "/lab/panel-network.webp",
        width: 1290,
        height: 608,
        caption: { en: "The live map. Red means off or out of reach.", pt: "O mapa ao vivo. Vermelho é desligado ou fora de alcance." },
      },
    ],
  },
  {
    title: { en: "OpenMicroE", pt: "OpenMicroE" },
    body: {
      en: "An electronics app I am building in React for my own boards, with schematic, board, 3D, code and soldering views of the same circuit.",
      pt: "Um app de eletrônica que estou fazendo em React para as minhas próprias placas, com vistas de esquema, placa, 3D, código e solda do mesmo circuito.",
    },
  },
]
