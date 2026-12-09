window.STUDY_DATA = window.STUDY_DATA || {
  blocks: [],
  flashcards: [],
  questions: [],
  traps: [],
  formulas: []
};

window.STUDY_DATA.blocks.push(
  {
    id: "b1",
    number: 1,
    title: "Bloque 1: Materias Primas (Arcillosas y No Arcillosas)",
    shortTitle: "Materias Primas",
    chipClass: "chip-b1",
    sources: "Materias primas arcillosas.pdf (95 diap.) · Materias primas no arcillosas.pdf (43 diap.)",
    description: "Origen y estructura laminar de arcillas (1:1 vs. 2:1), CIC, potencial zeta y overdoping, plasticidad, inversiones/conversiones de sílice, fundentes, refractarios, alúmina Bayer y zirconia.",
    submodules: [
      {
        id: "b1-m1",
        title: "1.1 Arcillas: origen, clasificación y arquitectura 1:1 vs. 2:1",
        lead: "Las arcillas son filosilicatos hidratados de grano fino originados por la meteorización química de rocas ígneas como el granito (cuarzo + mica + feldespato; el feldespato es el menos estable y al hidratarse y perder K₂O y SiO₂ genera caolinita).",
        boxes: [
          {
            title: "Origen geológico y tipos de arcillas industriales",
            bullets: [
              "<strong>Arcillas residuales (China clays / Caolín):</strong> depositadas en su roca madre. Contaminantes (sílice, mica, feldespato) son más gruesos que el mineral arcilloso → fáciles de separar. Usos: porcelana, papel.",
              "<strong>Arcillas sedimentarias (Ball clays / Arcilla de bolas):</strong> transportadas por agua; grano muy fino y alto contenido orgánico. <em>Ventajas:</em> alta plasticidad y resistencia en seco. <em>Desventajas:</em> mal color de quema y baja refractariedad.",
              "<strong>Chamota (Fireclays):</strong> feldespato + caolinita (residuales o sedimentarias), frecuentemente asociadas a depósitos de carbón → naturaleza refractaria y buena plasticidad.",
              "<strong>Ladrillo cerámico (Brick clay):</strong> tipo caolinítico o illítico con alto hierro e impurezas → NO requiere añadir fundentes y sinteriza a baja temperatura."
            ]
          },
          {
            title: "Reglas clave de los polimorfos y capas 2:1 neutras",
            bullets: [
              "<strong>Grupo Caolín:</strong> Nacrita, Dickita, Caolinita y Halloysita comparten la <strong>misma fórmula estructural</strong> Al₂(OH)₄·Si₂O₅ (Al₂Si₂O₅(OH)₄); solo difieren en el apilamiento de las láminas.",
              "<strong>Nacrita:</strong> átomos correspondientes alineados directamente uno encima del otro.",
              "<strong>Dickita y Caolinita:</strong> capas desplazadas a posiciones fijas.",
              "<strong>Halloysita:</strong> desplazamientos completamente aleatorios (morfología tubular/alargada).",
              "<strong>Neutralidad 2:1 sin sustituciones:</strong> la <strong>pirofilita</strong> usa 2 Al³⁺ en la capa octaédrica; el <strong>talco</strong> (capa brucita) usa 3 Mg²⁺."
            ]
          }
        ],
        table: {
          headers: ["Propiedad", "Grupo Caolín (1:1)", "Montmorillonita (2:1)", "Mica / Illita (2:1)"],
          rows: [
            ["Arquitectura de láminas", "1 capa tetraédrica Si–O + 1 capa octaédrica gibsita Al(OH)₃", "1 capa gibsita (o brucita) atrapada entre 2 capas de sílice", "Similar a 2:1 con cationes K⁺ interlaminares (distancia basal ~10 Å)"],
            ["Fuerza entre láminas", "Enlaces de hidrógeno (O con OH opuestos) + Van der Waals", "Solo Van der Waals (las caras externas son de sílice → sin OH expuestos)", "Fuerte enlace iónico interlaminar por iones K⁺"],
            ["Comportamiento con agua", "Poco hinchamiento; unión más fuerte", "Gran hidratación e hinchamiento interlaminar; disociación de láminas", "Mica: NO es arcilla ni da masa plástica. Illita: menos K y más agua que moscovita"],
            ["Superficie específica / CIC", "Hasta 15 m²/g (alta crist.) o 50 m²/g; CIC 3–5 meq/100g", "80–300 m²/g; CIC 80–200 meq/100g", "Illita: hasta 50 m²/g; CIC 10–50 meq/100g (difícil separar en fireclays)"]
          ]
        },
        diagramId: "clay-layers",
        trap: "Trampa frecuente: afirmar que la mica es una arcilla plástica o que la montmorillonita forma puentes de hidrógeno entre sus láminas. La mica NO forma pasta plástica con agua, y en la montmorillonita ambas caras externas son de sílice (sin OH expuestos), por lo que solo hay fuerzas débiles de Van der Waals."
      },
      {
        id: "b1-m2",
        title: "1.2 Carga eléctrica, CIC, doble capa, potencial zeta y plasticidad",
        lead: "El comportamiento reológico y de colado de una arcilla depende de cómo adquiere carga superficial y de la doble capa eléctrica que forma con cationes intercambiables y moléculas polares de agua.",
        boxes: [
          {
            title: "Mecanismos de carga superficial y CIC",
            bullets: [
              "<strong>Sustitución isomórfica (domina en Montmorillonita):</strong> reemplazo de un catión por otro de radio similar. Si entra menor valencia (Al³⁺ por Si⁴⁺, o Mg²⁺ por Al³⁺) → <strong>carga neta negativa</strong> compensada por cationes externos. Si entra mayor valencia → carga positiva. Si es igual valencia (Ca²⁺ por Mg²⁺) → neutra.",
              "<strong>Ruptura de enlaces en bordes (domina en Caolín):</strong> valencias insatisfechas donde termina el cristal → permite adsorber tanto cationes como aniones.",
              "<strong>Carga pH-dependiente (grupos Al–OH y Si–OH en bordes):</strong> a <strong>pH alto</strong> (exceso OH⁻) se desprotonan y generan <strong>carga negativa</strong> (Al–O⁻); a <strong>pH bajo</strong> (exceso H⁺) se protonan y generan <strong>carga positiva</strong> (Al–OH₂⁺).",
              "<strong>Orden preferido de adsorción de cationes:</strong> <code>H⁺ &gt; Mg²⁺ &gt; Ca²⁺ &gt; Li⁺ &gt; Na⁺ &gt; K⁺</code>."
            ]
          },
          {
            title: "Doble capa, potencial zeta (ζ), overdoping y plasticidad",
            bullets: [
              "<strong>Potencial zeta (ζ):</strong> magnitud de la carga en el límite de la capa de agua rígidamente retenida: <code>ζ = 4πed / D</code> (e: densidad de carga, d: espesor doble capa, D: constante dieléctrica).",
              "<strong>Umbral de estabilidad coloidal:</strong> requiere <code>|ζ| ≥ 0.02 V</code>. Valores típicos en arcilla refractaria: Ca²⁺ (-0.01 V, flocula), H⁺ (-0.02 V), Mg²⁺ (-0.04 V), Na⁺ (-0.06 V, máxima defloculación).",
              "<strong>Overdoping y coloides protectores:</strong> exceso de NaOH suprime la ionización de la arcilla Na⁺ y hace caer el potencial zeta (reagregación). El <strong>silicato de sodio (Na₂SiO₃)</strong> aporta grandes aniones coloidales que entran en la doble capa y evitan el overdoping.",
              "<strong>Absorción vs. Adsorción:</strong> absorción = proceso físico/capilar; adsorción = interacción química superficial. <strong>Plasticidad:</strong> depende de morfología laminar, grano muy fino y agua lubricante; medida con <strong>Límites de Atterberg</strong> (Cazuela de Casagrande) y mapa de extrusión de Marsigli–Dondi."
            ]
          }
        ],
        table: {
          headers: ["Propiedad de la barbotina / pieza colada", "Efecto de la defloculación (ej. con Na⁺)"],
          rows: [
            ["Densidad aparente de pieza colada o seca", "Aumenta (mejor empaquetamiento de partículas dispersas)"],
            ["Resistencia en seco de la pieza colada", "Aumenta"],
            ["Viscosidad y tixotropía de la barbotina", "Disminuyen"],
            ["Velocidad de colado (casting rate)", "Disminuye (pared más compacta y menos permeable)"],
            ["Contracción de secado y humedad crítica", "Disminuyen"],
            ["Velocidad de sedimentación", "Disminuye"]
          ]
        },
        diagramId: "zeta-overdoping",
        trap: "En defloculación, las fuerzas repulsivas están al máximo (cationes muy electropositivos como Na⁺ que ionizan bien). En floculación predominan fuerzas de Van der Waals y cationes poco ionizantes (H⁺, Ca²⁺). ¡Ojo! El NaCl baja el potencial zeta desde el principio, mientras que el NaOH lo sube hasta un máximo antes de caer por overdoping."
      },
      {
        id: "b1-m3",
        title: "1.3 Materias primas no plásticas: Sílice (inversiones vs. conversiones) y Fundentes",
        lead: "Las materias primas no plásticas (desgrasantes y fundentes) controlan la contracción, el rango de sinterización y el riesgo de agrietamiento térmico.",
        boxes: [
          {
            title: "Conversiones vs. Inversiones de la sílice",
            bullets: [
              "<strong>Conversiones (Cuarzo ↔ Tridimita ↔ Cristobalita):</strong> implican ruptura de enlaces de valencia Si–O y reordenamiento mayor → requieren mucha energía y son lentas.",
              "<strong>Inversiones (α ⇌ β dentro de una misma forma):</strong> solo implican rotación de enlaces Si–O (sin romper enlaces), requieren poca energía y ocurren <strong>casi instantáneamente</strong> con cambios bruscos de volumen que pueden agrietar la pieza en cocción o enfriamiento.",
              "<strong>α-cuarzo ⇌ β-cuarzo:</strong> <strong>573 °C</strong> · expansión lineal <strong>0.45 %</strong> (gravedad específica 2.65).",
              "<strong>α-tridimita ⇌ β₁-tridimita (117 °C, 0.1 %)</strong> y <strong>β₁ ⇌ β₂ (163 °C)</strong> (GE 2.28).",
              "<strong>α-cristobalita ⇌ β-cristobalita:</strong> <strong>220–280 °C</strong> · expansión lineal <strong>1.0 %</strong> (la más peligrosa en volumen; GE 2.32)."
            ]
          },
          {
            title: "Fundentes y su acción en pastas triaxiales",
            bullets: [
              "<strong>Definición:</strong> material que reduce la temperatura de fusión de una mezcla; su carácter fundente depende también del material al que se adiciona (ej. CaO y MgO son refractarios puros, pero con SiO₂ y álcalis forman fases de bajo punto de fusión).",
              "<strong>Feldespatos:</strong> Ortoclasa (K), Albita (Na), Anortita (Ca), Celsiana (Ba). Estructura de sílice con reemplazo parcial de Si por Al.",
              "<strong>Sienita nefelínica:</strong> contiene nefelina, feldespato y mica; mayor contenido de álcali que el feldespato → <strong>fundente más vigoroso</strong>, menor T de sinterización, rango más amplio y menor alabeo.",
              "<strong>Otros no plásticos clave:</strong> <em>Piedra de Cornualles</em> (etapa intermedia de alteración del feldespato), <em>Cenizas de hueso</em> (Ca₃(PO₄)₂; residuo orgánico baja plasticidad), <em>Talco</em> (pastas esteatitas de clinoenstatita 60–90 % para aisladores alta frecuencia; masas cordieríticas de baja dilatación térmica), <em>Carbonatos</em> (3–20 % en lozas/revestimientos)."
            ]
          }
        ],
        table: {
          headers: ["Temperatura (°C)", "Evento térmico en pasta triaxial (Smith, 2004)"],
          rows: [
            ["Hasta 200 °C", "Pérdida de humedad y eliminación de agua absorbida"],
            ["450 °C", "Deshidroxilación de los minerales arcillosos"],
            ["500 °C", "Oxidación de la materia orgánica"],
            ["573 °C", "Inversión del cuarzo (α → β)"],
            ["980 – 1000 °C", "Formación de espinelas y reacción exotérmica de caolinita → mullita primaria"],
            ["1050 – 1100 °C", "Fusión del feldespato (formación de vidrio) y crecimiento de mullita"],
            ["> 1200 – 1250 °C", "Mullita secundaria, cristobalita, cierre de poros (~60% vidrio, 21% mullita, 19% cuarzo)"]
          ]
        },
        trap: "No confundas las temperaturas de inversión: el cuarzo invierte a 573 °C (0.45 % exp. lineal), pero la mayor expansión lineal ocurre en la inversión de la cristobalita (220–280 °C, 1 %). Además, las inversiones ocurren tanto al calentar como al enfriar (donde la pieza ya está vitrificada y es más frágil)."
      },
      {
        id: "b1-m4",
        title: "1.4 Materias primas no arcillosas, refractarios, alúmina Bayer y zirconia",
        lead: "Los refractarios deben resistir alta temperatura sin deformarse ni romperse, mantener resistencia mecánica en caliente y resistir el ataque químico de escorias/gases.",
        boxes: [
          {
            title: "Clasificación química y puntos de fusión (°C)",
            bullets: [
              "<strong>Ácidos:</strong> Sílice SiO₂ (1710 °C), Arcilla / caolinita pura (1770 °C).",
              "<strong>Neutros:</strong> Alúmina Al₂O₃ (2050 °C), Mullita 3Al₂O₃·2SiO₂ (1810 °C), Cromita FeO·Cr₂O₃, Óxido de cromo Cr₂O₃ (2430 °C), Grafito (3700 °C).",
              "<strong>Básicos:</strong> MgO (2800 °C), ZrO₂ (2720 °C), CaO (2570 °C), BaO (1920 °C).",
              "<strong>Cono Pirométrico Equivalente (Seger / Orton):</strong> mide el efecto combinado de temperatura y tiempo mediante el encorvamiento de 3 conos: <em>guía</em>, <em>objetivo</em> y <em>guarda</em>. En alumino-silicatos, las impurezas fundentes reducen la refractariedad real por debajo del diagrama puro SiO₂–Al₂O₃."
            ]
          },
          {
            title: "Alúmina (Proceso Bayer), Zirconia, Cromita y Tierras Raras",
            bullets: [
              "<strong>Alúmina (Al₂O₃):</strong> de bauxita (gibbsita, boehmita, diáspora) con NaOH (Proceso Bayer) → precipita Al(OH)₃ → calcinación a alúminas de transición hasta <strong>α-Al₂O₃</strong> (hexagonal/romboédrica, corindón). <em>Comerciales:</em> calcinadas, tabulares, fundidas. <em>Especiales:</em> bajo sodio (&lt;0.1 %), alta pureza (&gt;99.99 %), por sol-gel, hidrotermal o CVD.",
              "<strong>Magnesita (MgCO₃ → MgO) y Dolomita (CaCO₃·MgCO₃):</strong> básicos, resisten escorias básicas; sufren <strong>rehidratación</strong> (aún mayor en dolomita, causando desintegración).",
              "<strong>Cromita vs. Cromita–Magnesita:</strong> cromita es neutra (regulador/separador entre refractarios ácidos y básicos), pero con mal choque térmico. Añadir magnesita mejora choque térmico y carga, aunque puede fallar por «rotura del óxido de hierro» (expansión).",
              "<strong>Zirconia (ZrO₂):</strong> en naturaleza como circón (ZrSiO₄). No es mojada por fundidos (ideal para crisoles). Nunca se usa pura por cambio de fase a ~<strong>1000 °C</strong>; se estabiliza con CaO (lima), CeO₂, MgO o Y₂O₃.",
              "<strong>Otros y estratégicos:</strong> ZnO (varistores; por oxidación de vapor de Zn o reducción de esfalerita), no óxidos (SiC, B₄C, BN, Si₃N₄, grafito), TiO₂ (ilmenita es la fuente más frecuente; rutilo y anatasa) y REO (CeO₂ de monacita/bastnasita; Y₂O₃ de xenotima y arcillas de adsorción iónica)."
            ]
          }
        ],
        table: {
          headers: ["Refractario", "% Al₂O₃ / Composición", "Capacidad de carga en caliente", "Choque térmico y nota clave"],
          rows: [
            ["Ladrillo de sílice", "~SiO₂ de cuarcita", "Muy alta (casi hasta fusión)", "Pobre choque térmico; sinterización lenta por inversiones de cuarzo/cristobalita. Super-resistentes: menos impurezas → mejor carga en caliente"],
            ["Semi-sílice", "10 – 12 % Al₂O₃", "Menor que sílice", "Mejor choque térmico y más económico; ablandamiento ~1600 °C"],
            ["Arcilla refractaria", "30 – 45 % Al₂O₃", "Baja (resistencia ligada a fase vítrea)", "El más común/barato; T trabajo menor a su refractariedad; buena resistencia a escorias"],
            ["Silimanita (Al₂SiO₅)", "62 % Al₂O₃ (fusión 1850 °C)", "Menor que ladrillo de sílice", "Buen choque térmico; polimorfos Silimanita/Kianita/Andalucita → mullita + sílice al calentar"],
            ["Mullita (3Al₂O₃·2SiO₂)", "72 % Al₂O₃ (1810–1850 °C)", "Alta", "Expansión térmica uniforme y excelente resistencia a escorias"],
            ["Aislantes vs. Densos", "Alta porosidad vs. baja", "Porosos tienen menor carga", "Porosidad reduce pérdida de calor, pero facilita penetración de escorias/gases y reduce erosión"]
          ]
        },
        trap: "Trampa doble: (1) La principal diferencia entre el ladrillo de sílice normal y el super-resistente NO es tanto su punto de fusión sino su capacidad para soportar cargas a alta temperatura al remover impurezas. (2) En refractarios aislantes, alta porosidad mejora el aislamiento térmico pero reduce la resistencia química a escorias y la capacidad de carga."
      }
    ]
  },
  {
    id: "b2",
    number: 2,
    title: "Bloque 2: Reología de Pastas y Técnicas de Conformado",
    shortTitle: "Reología y Conformado",
    chipClass: "chip-b2",
    sources: "Reología de pastas.pdf (52 diap.) · Técnicas de conformado.pdf (122 diap.)",
    description: "Ecuación de Einstein, partículas atractivas vs. no atractivas, desfloculación y eflorescencias, tixotropía y defectos de colada, prensado uniaxial/CIP/HIP, PIM, extrusión, barbotina y espumas cerámicas (Gibson-Ashby).",
    submodules: [
      {
        id: "b2-m1",
        title: "2.1 Reología de suspensiones, ecuación de Einstein y formulaciones",
        lead: "Los sistemas cerámicos exhiben un comportamiento intermedio entre fluido newtoniano y sólido elástico, gobernado por la fracción volumétrica de sólidos, su granulometría y las fuerzas de atracción/repulsión.",
        boxes: [
          {
            title: "Partículas no atractivas vs. atractivas y ecuación de Einstein",
            bullets: [
              "<strong>Suspensiones no atractivas:</strong> mantienen comportamiento <strong>newtoniano hasta ~30 % en volumen</strong> de sólidos. Viscosidad relativa <code>ηᵣ = η / η₀</code>.",
              "<strong>Ecuación de Einstein:</strong> <code>ηᵣ = 1 + 2.5c</code> (válida solo para suspensiones <em>muy diluidas</em> de partículas <em>esféricas, rígidas y uniformes</em>).",
              "<strong>Efecto granulométrico:</strong> a igual concentración <code>c</code>, una suspensión con <strong>tamaños distintos</strong> (distribución continua) tiene <strong>menor viscosidad</strong> y admite mayor contenido máximo de sólidos que una de tamaños iguales.",
              "<strong>Suspensiones atractivas (arcillas plásticas, alúmina floculada):</strong> presentan mayor viscosidad relativa y <strong>pierden el comportamiento newtoniano a concentraciones muy bajas</strong>."
            ]
          },
          {
            title: "Tipos de pastas y empastes serigráficos",
            bullets: [
              "<strong>Pasta cerámica tradicional:</strong> ~50 % mineral arcilloso (plástico) + ~50 % desgrasantes (cuarzo, feldespatos, carbonatos). En barbotinas, 50–60 % polvo es estable; <strong>60–70 % de sólidos</strong> es crítico.",
              "<strong>Empastes serigráficos:</strong> pigmento/fundente en <strong>disolventes orgánicos</strong> (no agua). Deben tener: (1) partícula homogénea muy fina, (2) <strong>viscosidad elevada y constante</strong> en tiempo y T, y (3) <strong>límite de fluidez elevado</strong> (fluye con la espátula y cesa al retirar el esfuerzo)."
            ]
          }
        ],
        table: {
          headers: ["Sistema / Manufactura", "% Agua (o humedad)", "% Polvo / Sólidos", "Productos típicos"],
          rows: [
            ["Prensado en seco automatizado (Conformado)", "0 – 4 % humedad", "96 – 100 % (granulado spray-dried)", "Piezas técnicas de alta cadencia y tolerancia"],
            ["Manufactura en seco de revestimientos (Tabla Reología)", "5 – 10 % agua", "90 – 95 %", "Azulejos, pavimentos, revestimientos"],
            ["Prensado en húmedo", "10 – 15 % humedad", "85 – 90 %", "Pastas con arcillas (poco automatizable)"],
            ["Conformado plástico / Extrusión", "15 – 25 % agua", "75 – 85 %", "Ladrillos, tejas, tubos, colmenas"],
            ["Barbotina / Colado (Slip casting)", "30 – 50 % agua", "50 – 70 % (crítico 60–70 %)", "Lozas, sanitarios, porcelana artística, refractarios"]
          ]
        },
        trap: "La ecuación de Einstein (ηᵣ = 1 + 2.5c) NO sirve para barbotinas concentradas ni para arcillas atractivas; solo aplica en régimen muy diluido con esferas rígidas sin interacción. Además, recuerda que para empastes serigráficos se busca viscosidad ALTA y límite de fluidez ALTO, justo lo opuesto a una barbotina de colado."
      },
      {
        id: "b2-m2",
        title: "2.2 Desfloculantes, esmaltes, tixotropía y defectos de colada",
        lead: "Ajustar una barbotina exige eliminar sales solubles dañinas, elegir el desfloculante y el orden de adición correctos, y balancear viscosidad frente a tixotropía.",
        boxes: [
          {
            title: "Eflorescencias y familias de desfloculantes",
            bullets: [
              "<strong>Eflorescencias:</strong> causadas por sulfatos solubles (Na, K, Mg, Ca) y sales de vanadio. Se neutralizan con <strong>BaCO₃ o BaCl₂</strong> para precipitar <strong>BaSO₄ insoluble</strong> (<code>MSO₄ + BaCO₃ → MCO₃ + BaSO₄↓</code>).",
              "<strong>Orden obligatorio en porcelana (Na₂CO₃ + Na₂SiO₃):</strong> primero añadir <strong>carbonato sódico</strong> y hacer el <strong>ajuste final con silicato sódico</strong>.",
              "<strong>Carbonato / Silicato sódico:</strong> económicos, pero margen de trabajo estrecho.",
              "<strong>Polifosfatos (Naₙ₊₂PₙO₃ₙ₊₁):</strong> quelantes de cationes polivalentes, pH 8–9; <em>pierden acción con el tiempo</em> y pueden generar vidrio de P₂O₅.",
              "<strong>Humatos:</strong> baratos, pero baja solubilidad y dejan residuos carbonosos en cocción.",
              "<strong>Poliacrilatos:</strong> polielectrolitos aniónicos muy enérgicos (0.1 %), pero pueden generar espuma (pinchado)."
            ]
          },
          {
            title: "Barbotina de esmaltes, CMC vs. MC y tixotropía",
            bullets: [
              "<strong>En esmaltes:</strong> el desfloculante se añade en molienda; los <strong>ligantes</strong> (CMC, MC, PVA) mejoran adhesión en crudo y frenan secado; los <strong>suspensionantes</strong> (arcillas/caolines 2–5 %) y <strong>reguladores</strong> (NaCl, CaCl₂) evitan sedimentación.",
              "<strong>CMC vs. Metilcelulosa (MC):</strong> la CMC reacciona con cationes 2+/3+ (agua dura) y flocula perdiendo efecto ligante; cuando hay muchas sales disueltas se prefiere <strong>MC</strong> (aunque puede dar espuma → usar antiespumantes).",
              "<strong>Tixotropía (Fig. 8.3–8.4):</strong> aumento de viscosidad en reposo con el tiempo. A menor % de desfloculante y/o mayor densidad de barbotina, mayor viscosidad y mayor tixotropía. El exceso de desfloculante causa rebote de viscosidad (sobredesfloculación)."
            ]
          }
        ],
        table: {
          headers: ["Desviación en colada", "Comportamiento del moldeado y desagüe", "Defectos visibles en la pieza"],
          rows: [
            ["Viscosidad muy alta", "Flujo lento", "Sin fallos de moldeo reconocibles (pero difícil llenado)"],
            ["Viscosidad muy baja", "Penetración/flujo excesivo", "Estrías, manchas de colada y formación de aureolas"],
            ["Tixotropía muy alta", "Moldeado rápido; desagüe lento e incompleto", "Piezas blandas de alta humedad y secado lento"],
            ["Tixotropía muy baja", "Moldeado lento; desagüe fácil", "Carreras y lágrimas; piezas duras de poca humedad y secado rápido"]
          ]
        },
        diagramId: "rheology-curves",
        trap: "Trampa clásica de examen: confundir tixotropía alta con baja. Si la tixotropía es MUY ALTA, la barbotina gelifica rápido al quedar en reposo → moldeado rápido pero desagüe lento e incompleto y piezas húmedas/blandas. Si es MUY BAJA, escurre demasiado fácil dejando carreras/lágrimas y paredes duras y secas."
      },
      {
        id: "b2-m3",
        title: "2.3 Conformado por polvos: Uniaxial, CIP, HIP y Moldeo por Inyección (PIM)",
        lead: "De los polvos atomizados al compacto en verde: el método elegido define los gradientes de densidad, la necesidad de aditivos orgánicos y la precisión dimensional.",
        boxes: [
          {
            title: "Compactación uniaxial: etapas y defectos de springback",
            bullets: [
              "<strong>Polvo ideal:</strong> gránulos esféricos <code>&gt;50 μm</code> obtenidos por <em>spray-drying</em>, con equilibrio entre resistencia mecánica al transporte y suavidad para deformarse.",
              "<strong>3 etapas de compactación:</strong> (I) reordenamiento de gránulos → (II) deformación de gránulos (elimina porosidad intergranular) → (III) eliminación de porosidad intragranular.",
              "<strong>Gradientes de densidad:</strong> debidos a la fricción polvo–pared rígida (se agravan al aumentar la relación altura/diámetro <code>L/D</code>; se atenúan con doble acción o molde flotante).",
              "<strong>End capping vs. Laminación:</strong> ambos nacen por baja resistencia en verde + alta presión de extracción (<em>springback</em>). En <strong>end capping</strong> actúa la recuperación elástica diferencial + adherencia al punzón (se desprende la tapa superior); en <strong>laminación</strong> domina la fricción en pared y la expansión lateral al salir de la matriz."
            ]
          },
          {
            title: "Moldeo por Inyección de Cerámicos (PIM / CIM)",
            bullets: [
              "<strong>Secuencia crítica:</strong> polvo + ligante termoplástico → mezclado → granulación → inyección → <strong>pieza en verde</strong> → <em>debinding</em> (eliminación de ligante) → <strong>pieza en marrón</strong> → sinterización.",
              "<strong>Ventajas y límite:</strong> geometrías muy complejas y tolerancias estrechas sin mecanizado para grandes series; restringido a espesores/tamaños <code>&lt;100 mm</code>.",
              "<strong>Defectos típicos:</strong> incompletas (baja P o mala lubricación), grandes poros (aire atrapado, solidificación prematura), grietas (golpes o debinding defectuoso), costuras, <em>jetting</em> y ampollas (<em>blisters</em>)."
            ]
          }
        ],
        table: {
          headers: ["Técnica", "Molde y presión", "Aditivos / Vacío", "Ventajas vs. Desventajas"],
          rows: [
            ["Uniaxial", "Matriz rígida (acero C-Cr o WC); 1 eje (simple, doble, flotante)", "Requiere ligantes (PVA, ceras) y lubricantes (estearatos)", "+ Económica, alta velocidad y tolerancia. − Gradientes de densidad por fricción (peor a alto L/D)"],
            ["CIP / PIF (Isostática en frío)", "Molde elastomérico sellado; fluido presurizante en todas direcciones", "NO requiere aglutinantes ni lubricantes", "+ Densidad uniforme, sin fricción de pared, tubos/3D. − Menor control dimensional, riesgo de contaminación por fuga (lagrimado)"],
            ["HIP (Isostática en caliente)", "Encapsulado metálico o vidrio + autoclave alta P y T", "Vacío previo en molde", "+ Máxima densidad, homogeneidad y formas complejas. − Muy costoso, discontinuo, bajo control dimensional"]
          ]
        },
        trap: "Recuerda la diferencia de estados en PIM: la pieza recién inyectada es la «pieza en verde» (con polímero), y solo después del debinding pasa a «pieza en marrón» antes de sinterizar. Y en CIP, la ausencia de matriz rígida elimina la necesidad de lubricantes y ligantes orgánicos."
      },
      {
        id: "b2-m4",
        title: "2.4 Extrusión, colada en barbotina y espumas cerámicas (Gibson–Ashby)",
        lead: "Para piezas largas de sección constante se usa extrusión; para formas complejas huecas sin presión, colada en yeso; y para cerámicos celulares, rutas porosas gobernadas por su densidad relativa.",
        boxes: [
          {
            title: "Extrusión (15–25 % agua) vs. Colada en barbotina (30–50 % agua)",
            bullets: [
              "<strong>Extrusión:</strong> pasta plástica forzada a través de boquilla de <strong>sección transversal constante</strong>. Las láminas de arcilla se orientan paralelas al flujo; mayor velocidad de salida → mayor orientación → menor humedad y menor contracción de secado.",
              "<strong>Tornillo sinfín vs. Pistón:</strong> el tornillo sinfín (con cámara de vacío) es continuo; las extrusoras de pistón trabajan por lotes y generan estratificación y aire atrapado.",
              "<strong>Colada en molde permeable (Slip casting):</strong> molde de yeso absorbe agua por capilaridad formando pared sólida (el crecimiento frena al engrosar la pared cerámica). Permite piezas huecas y complejas a bajo costo en frío, pero con baja cadencia, poca precisión dimensional y espesores delgados."
            ]
          },
          {
            title: "Sólidos celulares y espumas cerámicas",
            bullets: [
              "<strong>Arquitectura:</strong> celda abierta (masa en aristas/struts) vs. cerrada (aristas + caras); geometría ideal isotrópica: tetracaidecaedro.",
              "<strong>Modelo de Gibson y Ashby:</strong> la propiedad clave es la densidad relativa <code>ρ*/ρₛ</code>, con exponentes distintos: módulo elástico <code>E*/Eₛ ∝ (ρ*/ρₛ)²</code>; resistencia y tenacidad <code>σ*, K_IC* ∝ (ρ*/ρₛ)^(3/2)</code>.",
              "<strong>Porosidad jerárquica:</strong> microporos <code>&lt;2 nm</code>, mesoporos <code>2–50 nm</code>, macroporos <code>&gt;50 nm</code>."
            ]
          }
        ],
        table: {
          headers: ["Ruta de espumado", "Porosidad / Tamaño poro", "Microestructura de pared y resistencia"],
          rows: [
            ["Replicación de esponja polimérica", "40 – 95 % abierta (200 μm – 3 mm)", "Al pirólizar la esponja de PU quedan filamentos huecos y microgrietas → MENOR resistencia mecánica"],
            ["Aditivos de sacrificio (madera, sales, PMMA)", "20 – 90 % (1 – 700 μm)", "Porosidad isotrópica controlada por el porógeno"],
            ["Espumación directa (gas + estabilización)", "40 – 97 % abierta o cerrada", "Filamentos DENSOS (sin huecos internos) → mayor resistencia que réplica"],
            ["Gelcasting / Foam-gelcasting", "40 – &gt;90 % (30 μm – 2 mm)", "Paredes altamente densificadas → resistencia mecánica superior a la réplica a igual porosidad"]
          ]
        },
        trap: "¿Por qué a igual porosidad una espuma hecha por espumación directa o gelcasting resiste más que una por replicación de esponja? Porque en la replicación la pirólisis del poliuretano deja filamentos HUECOS y microgrietas internas."
      }
    ]
  }
);

window.STUDY_DATA.flashcards.push(
  {
    id: "fc-b1-1",
    block: "b1",
    front: "¿Por qué la montmorillonita (2:1) se hincha mucho más y tiene uniones laminares más débiles que la caolinita (1:1)?",
    back: "En la montmorillonita ambas caras externas son capas de sílice (los OH quedan atrapados adentro), por lo que NO hay puentes de hidrógeno entre láminas, solo fuerzas débiles de Van der Waals.",
    note: "La caolinita expone sílice de un lado y gibsita (OH) del otro, formando enlaces de hidrógeno."
  },
  {
    id: "fc-b1-2",
    block: "b1",
    front: "¿Qué tienen en común Nacrita, Dickita, Caolinita y Halloysita, y en qué difieren?",
    back: "Tienen exactamente la misma fórmula estructural Al₂(OH)₄·Si₂O₅. Solo difieren en cómo se apilan sus capas (alineadas en nacrita, desplazamiento fijo en dickita/caolinita, aleatorio en halloysita).",
    note: "Dato clave de Grupo Caolín (diap. 25–27)."
  },
  {
    id: "fc-b1-3",
    block: "b1",
    front: "Compara el mecanismo dominante de CIC en Montmorillonita vs. Caolinita y sus rangos (meq/100g).",
    back: "Montmorillonita: sustitución isomórfica (CIC 80–200 meq/100g). Caolinita: ruptura de enlaces en los bordes del cristal (CIC 3–5 meq/100g).",
    note: "En los bordes también actúa la carga pH-dependiente de grupos aluminol y silanol."
  },
  {
    id: "fc-b1-4",
    block: "b1",
    front: "¿Cuál es el orden preferido de adsorción de cationes en arcillas?",
    back: "H⁺ > Mg²⁺ > Ca²⁺ > Li⁺ > Na⁺ > K⁺",
    note: "Mientras más electropositivo el catión intercambiable (ej. Na⁺), mayor ionización y mayor potencial zeta."
  },
  {
    id: "fc-b1-5",
    block: "b1",
    front: "¿Cuál es la fórmula del potencial zeta (ζ), su valor mínimo para suspensión estable y qué es el overdoping?",
    back: "ζ = 4πed / D. Mínimo estable: ~0.02 V (en magnitud). Overdoping: caída de ζ por exceso de NaOH, que suprime la ionización de la arcilla sódica.",
    note: "Los coloides protectores como Na₂SiO₃ evitan el overdoping."
  },
  {
    id: "fc-b1-6",
    block: "b1",
    front: "Diferencia entre conversiones e inversiones de la sílice y sus temperaturas críticas de inversión.",
    back: "Conversiones (cuarzo ↔ tridimita ↔ cristobalita): rompen enlaces, lentas. Inversiones (α ⇌ β): rotación de enlaces Si–O, instantáneas. Cuarzo: 573 °C (0.45%); Tridimita: 117 °C y 163 °C; Cristobalita: 220–280 °C (1%).",
    note: "Los cambios bruscos de volumen en inversiones provocan agrietamiento."
  },
  {
    id: "fc-b1-7",
    block: "b1",
    front: "¿Por qué la sienita nefelínica es un fundente más vigoroso que el feldespato común?",
    back: "Porque tiene mayor contenido de álcali (Na₂O, K₂O), lo que permite temperaturas de sinterización más bajas, mayor rango de sinterización y menor alabeo.",
    note: "El talco, en cambio, se usa en esteatitas (aisladores HF) y cordieritas (baja dilatación)."
  },
  {
    id: "fc-b1-8",
    block: "b1",
    front: "Clasifica Sílice, Alúmina, Cromita, Magnesita y Zirconia como refractarios ácidos, neutros o básicos.",
    back: "Ácidos: Sílice y arcilla refractaria. Neutros: Alúmina, Mullita, Cromita, Cr₂O₃, Grafito. Básicos: Magnesita (MgO), Dolomita, CaO, BaO, Zirconia (ZrO₂).",
    note: "La cromita se usa como regulador/separador entre refractarios ácidos y básicos."
  },
  {
    id: "fc-b1-9",
    block: "b1",
    front: "¿Qué diferencia principalmente a los ladrillos de sílice super-resistentes de los normales?",
    back: "No tanto su refractariedad puntual, sino la mejora en su habilidad para soportar cargas a altas temperaturas tras remover impurezas fundentes.",
    note: "Los ladrillos de arcilla refractaria (30–45% Al₂O₃) tienen baja carga en caliente por su fase vítrea."
  },
  {
    id: "fc-b1-10",
    block: "b1",
    front: "¿Por qué no se usan refractarios de ZrO₂ puros y con qué se estabilizan?",
    back: "Por el cambio de fase con cambio de volumen alrededor de 1000 °C. Se estabilizan con cal/lima (CaO), cerio (CeO₂), magnesio (MgO) o itria (Y₂O₃).",
    note: "La zirconia no es mojada por muchos fundidos, por lo que es excelente para crisoles."
  },
  {
    id: "fc-b2-1",
    block: "b2",
    front: "¿Qué dice la ecuación de Einstein para viscosidad relativa y cuáles son sus 4 supuestos?",
    back: "ηᵣ = η / η₀ = 1 + 2.5c. Supuestos: suspensión muy diluida de partículas no atractivas, esféricas, rígidas y de tamaño uniforme.",
    note: "Las partículas no atractivas son newtonianas hasta ~30% vol.; las atractivas pierden newtonianidad pronto."
  },
  {
    id: "fc-b2-2",
    block: "b2",
    front: "¿Cómo se previenen las eflorescencias por sulfatos solubles y cuál es el orden de desfloculantes en porcelana?",
    back: "Se precipitan los sulfatos solubles como BaSO₄ insoluble añadiendo BaCO₃ o BaCl₂. En porcelana: primero Na₂CO₃ y ajuste final con Na₂SiO₃.",
    note: "Polifosfatos pierden efecto con el tiempo; humatos dejan carbón; poliacrilatos dan espuma."
  },
  {
    id: "fc-b2-3",
    block: "b2",
    front: "¿Por qué en esmaltes con muchas sales disueltas (agua dura) falla la CMC y se prefiere Metilcelulosa (MC)?",
    back: "La CMC reacciona con cationes divalentes y trivalentes formando sales insolubles, provocando floculación y pérdida de su efecto ligante; la MC tolera sales disueltas.",
    note: "Los ligantes también frenan la velocidad de secado para evitar fisuras."
  },
  {
    id: "fc-b2-4",
    block: "b2",
    front: "En colada en barbotina, distingue los defectos por tixotropía muy alta vs. tixotropía muy baja vs. viscosidad muy baja.",
    back: "Tixotropía muy alta: moldeado rápido, desagüe lento/incompleto, piezas blandas/húmedas. Tixotropía muy baja: moldeado lento, desagüe fácil con carreras y lágrimas, piezas duras. Viscosidad muy baja: estrías, manchas y aureolas.",
    note: "Tabla clave de la diap. 51 de Reología."
  },
  {
    id: "fc-b2-5",
    block: "b2",
    front: "¿Cuáles son los requisitos reológicos de un empaste serigráfico?",
    back: "Disolvente orgánico, partícula muy fina y homogénea, viscosidad elevada y constante en tiempo y T, y límite de fluidez elevado (fluye al empujar y se detiene al retirar el esfuerzo).",
    note: "Contrario a las barbotinas de colada."
  },
  {
    id: "fc-b2-6",
    block: "b2",
    front: "Enumera los rangos de agua/humedad típicos para prensado en seco, prensado en húmedo, extrusión y barbotina.",
    back: "Prensado en seco automatizado: 0–4% (5–10% agua en pastas revestimiento); prensado en húmedo: 10–15%; extrusión plástica: 15–25%; colada en barbotina: 30–50%.",
    note: "En barbotina, 60–70% de sólidos es la zona crítica de ajuste."
  },
  {
    id: "fc-b2-7",
    block: "b2",
    front: "En compactación uniaxial, diferencia End Capping vs. Laminación.",
    back: "Ambos ocurren por baja resistencia en verde y alta presión de extracción (springback). End capping: recuperación diferencial interna + adherencia al punzón (desprende tapa superior). Laminación: fricción en pared + expansión lateral al salir del molde.",
    note: "Los gradientes de densidad empeoran al aumentar la relación L/D."
  },
  {
    id: "fc-b2-8",
    block: "b2",
    front: "Compara CIP vs. Uniaxial vs. HIP en uso de aditivos, uniformidad de densidad y control dimensional.",
    back: "Uniaxial: requiere ligantes/lubricantes, gradientes de densidad, buen control dimensional. CIP: sin ligantes/lubricantes, densidad uniforme, menor control dimensional. HIP: añade T (autoclave) y vacío en molde metálico/vidrio, máxima densidad pero caro y discontinuo.",
    note: "En CIP un fallo de sellado del elastómero produce contaminación (lagrimado)."
  },
  {
    id: "fc-b2-9",
    block: "b2",
    front: "En Moldeo por Inyección Cerámica (PIM), ¿qué diferencia a la pieza en verde de la pieza en marrón?",
    back: "Pieza en verde = recién inyectada (polvo + ligante termoplástico). Pieza en marrón = tras eliminar el ligante (debinding), justo antes de sinterizar.",
    note: "El PIM está limitado a espesores/tamaños < 100 mm."
  },
  {
    id: "fc-b2-10",
    block: "b2",
    front: "En espumas cerámicas (Gibson–Ashby), ¿cómo escalan E* y σ* con la densidad relativa, y por qué falla más la replicación?",
    back: "E*/Eₛ ∝ (ρ*/ρₛ)² mientras que σ*/σₛ y K_IC* ∝ (ρ*/ρₛ)^(3/2). La replicación polimérica resiste menos a igual porosidad porque al quemar la esponja deja filamentos huecos y microgrietas.",
    note: "La espumación directa y el gelcasting producen filamentos/paredes densas."
  }
);

window.STUDY_DATA.questions.push(
  {
    id: "q-b1-1",
    block: "b1",
    question: "¿Por qué la montmorillonita presenta una capacidad de hinchamiento en agua y una superficie específica mucho mayores que la caolinita?",
    options: [
      "Porque tiene estructura 1:1 con grupos hidroxilo expuestos en ambas caras externas",
      "Porque en su estructura 2:1 ambas caras externas son de sílice sin OH expuestos, impidiendo enlaces de hidrógeno entre láminas",
      "Porque posee iones K⁺ fuertemente enlazados entre las láminas que atraen moléculas de agua",
      "Porque su fórmula estructural contiene más aluminio octaédrico que la caolinita y forma enlaces covalentes con el agua"
    ],
    correctIndex: 1,
    explanation: "En la montmorillonita (2:1), la capa de gibsita queda entre dos capas de sílice; al no haber grupos OH en la superficie externa no se forman enlaces de hidrógeno, quedando las láminas unidas solo por débiles fuerzas de Van der Waals."
  },
  {
    id: "q-b1-2",
    block: "b1",
    question: "Sobre los miembros del grupo caolín (caolinita, nacrita, dickita y halloysita), es correcto afirmar que:",
    options: [
      "Poseen distinta fórmula química pero idéntico apilamiento laminar",
      "La caolinita debe su alta CIC (80–200 meq/100g) a sustitución isomórfica",
      "Todos comparten la misma fórmula estructural Al₂(OH)₄·Si₂O₅ y difieren únicamente en el apilamiento de las capas",
      "La halloysita es una arcilla 2:1 con desplazamientos alineados uno sobre otro"
    ],
    correctIndex: 2,
    explanation: "Todos los miembros del grupo caolín comparten la fórmula Al₂(OH)₄·Si₂O₅ y se diferencian en el apilamiento: alineado (nacrita), desplazado fijo (dickita/caolinita) y completamente aleatorio (halloysita)."
  },
  {
    id: "q-b1-3",
    block: "b1",
    question: "Si en una red silicatada ocurre sustitución isomórfica reemplazando un catión Si⁴⁺ por un Al³⁺, el efecto neto es:",
    options: [
      "No genera cambio de carga porque ambos cationes tienen radio similar",
      "Genera un exceso de carga positiva en la red",
      "Genera un déficit de carga positiva (carga neta negativa) balanceado por adsorción de cationes externos",
      "Destruye la estructura laminar convirtiendo la arcilla en mica moscovita"
    ],
    correctIndex: 2,
    explanation: "Cuando un catión de menor valencia (Al³⁺) reemplaza a uno de mayor valencia (Si⁴⁺), se genera carga neta negativa en la lámina, que atrae cationes intercambiables externos."
  },
  {
    id: "q-b1-4",
    block: "b1",
    question: "Al analizar los grupos –OH en los bordes de una partícula de arcilla (carga pH-dependiente), si se disminuye drásticamente el pH (medio muy ácido), ocurre:",
    options: [
      "Desprotonación (Al–O⁻) generando carga neta negativa",
      "Protonación (Al–OH₂⁺) generando cargas positivas en los bordes",
      "Aumento máximo del potencial zeta por encima de 0.06 V",
      "Eliminación permanente de los grupos hidroxilo como en la calcinación"
    ],
    correctIndex: 1,
    explanation: "Al disminuir el pH aumentan los iones H⁺, los cuales se unen a los grupos –OH de borde (protonación) generando cargas positivas (Al–OH₂⁺)."
  },
  {
    id: "q-b1-5",
    block: "b1",
    question: "¿Qué ocurre al agregar un exceso de NaOH a una suspensión de arcilla sódica (fenómeno de overdoping)?",
    options: [
      "El potencial zeta sigue creciendo indefinidamente y mejora la fluidez",
      "El exceso de NaOH suprime la ionización de la arcilla sódica, reduciendo el potencial zeta y favoreciendo la agregación",
      "Se precipita BaSO₄ insoluble evitando eflorescencias",
      "Los cationes Na⁺ se sustituyen espontáneamente por Ca²⁺ aumentando el potencial zeta"
    ],
    correctIndex: 1,
    explanation: "El exceso de NaOH actúa como supresor de la ionización (overdoping), reduciendo el potencial zeta por debajo del umbral de estabilidad (~0.02 V). El silicato de sodio actúa como coloide protector para prevenirlo."
  },
  {
    id: "q-b1-6",
    block: "b1",
    question: "Respecto a la sílice en pastas cerámicas, ¿cuál transformación es casi instantánea, ocurre con rotación de enlaces Si–O y produce la mayor expansión lineal (~1 %)?",
    options: [
      "Conversión cuarzo → tridimita a 870 °C",
      "Inversión α-cuarzo ⇌ β-cuarzo a 573 °C",
      "Inversión α-cristobalita ⇌ β-cristobalita entre 220 y 280 °C",
      "Conversión tridimita → cristobalita a 1470 °C"
    ],
    correctIndex: 2,
    explanation: "Las inversiones no rompen enlaces y son instantáneas. La de α-cuarzo ⇌ β-cuarzo ocurre a 573 °C (0.45%), mientras la de α-cristobalita ⇌ β-cristobalita ocurre a 220–280 °C con ~1% de expansión lineal."
  },
  {
    id: "q-b1-7",
    block: "b1",
    question: "¿Cuál de los siguientes materiales actúa como fundente más vigoroso que el feldespato común, permitiendo menor temperatura de sinterización, mayor rango de cocción y menor alabeo?",
    options: [
      "Cuarcita molida",
      "Sienita nefelínica",
      "Silimanita pura",
      "Zirconia estabilizada con itria"
    ],
    correctIndex: 1,
    explanation: "La sienita nefelínica contiene nefelina y tiene mayor proporción de álcalis que el feldespato, comportándose como un fundente más vigoroso con mayor rango de sinterización y menor alabeo."
  },
  {
    id: "q-b1-8",
    block: "b1",
    question: "Una planta necesita separar un revestimiento refractario ácido de un refractario básico para evitar ataque químico mutuo. ¿Cuál refractario neutro cumple típicamente la función de regulador/separador?",
    options: [
      "Dolomita",
      "Ladrillo de semi-sílice",
      "Cromita (FeO·Cr₂O₃)",
      "Arcilla refractaria de bajo costo"
    ],
    correctIndex: 2,
    explanation: "La cromita es un refractario neutro químicamente inerte empleado como regulador entre refractarios ácidos y básicos para evitar su reacción."
  },
  {
    id: "q-b1-9",
    block: "b1",
    question: "Al comparar ladrillos de arcilla refractaria (30–45 % Al₂O₃) frente a ladrillos de sílice, ¿por qué los primeros tienen menor capacidad de carga a alta temperatura?",
    options: [
      "Porque contienen zirconia que cambia de fase a 1000 °C",
      "Porque su resistencia en la quema depende de la fase vítrea, la cual se ablanda bajo carga antes de alcanzar su refractariedad",
      "Porque tienen un 72 % de alúmina en forma de mullita",
      "Porque sufren rehidratación espontánea con la humedad ambiente"
    ],
    correctIndex: 1,
    explanation: "En los refractarios de arcilla refractaria la cohesión se debe a la fase vítrea, lo que limita su resistencia bajo carga a alta temperatura por debajo de su punto de refractariedad."
  },
  {
    id: "q-b1-10",
    block: "b1",
    question: "¿Por qué la zirconia (ZrO₂) pura no se utiliza directamente como ladrillo refractario y qué aditivos suelen emplearse para estabilizarla?",
    options: [
      "Porque funde por debajo de 1500 °C; se estabiliza con Na₂O y K₂O",
      "Porque es mojada agresivamente por todos los metales fundidos; se estabiliza con BaCO₃",
      "Porque sufre un cambio de fase alrededor de 1000 °C que compromete su integridad; se estabiliza con CaO, Ce, Mg o Y₂O₃",
      "Porque es un refractario ácido muy reactivo con escorias silíceas; se estabiliza con cuarzo"
    ],
    correctIndex: 2,
    explanation: "La zirconia presenta una transformación de fase a ~1000 °C con cambio de volumen destructivo; por ello se estabiliza con cal (CaO), cerio, magnesio o itria."
  },
  {
    id: "q-b2-1",
    block: "b2",
    question: "Según las curvas de viscosidad relativa ηᵣ vs. fracción volumétrica c en suspensiones no atractivas, a igual concentración de sólidos:",
    options: [
      "Las partículas de tamaños iguales presentan menor viscosidad que las de tamaños distintos",
      "Las partículas de tamaños distintos (granulometría continua) presentan menor viscosidad relativa que las de tamaños iguales",
      "La ecuación de Einstein (ηᵣ = 1 + 2.5c) predice la viscosidad exacta hasta 70 % en volumen",
      "Las suspensiones de arcillas plásticas son perfectamente newtonianas hasta 30 % en volumen"
    ],
    correctIndex: 1,
    explanation: "Una distribución continua (tamaños distintos) empaqueta mejor las partículas y produce menor viscosidad relativa que tamaños iguales. La ecuación de Einstein solo aplica a sistemas muy diluidos."
  },
  {
    id: "q-b2-2",
    block: "b2",
    question: "Para evitar eflorescencias producidas por sulfatos solubles en una pasta cerámica y para desflocular correctamente una barbotina de porcelana se debe:",
    options: [
      "Añadir NaCl para precipitar los sulfatos, y desflocular primero con Na₂SiO₃ y al final con Na₂CO₃",
      "Añadir BaCO₃ o BaCl₂ para precipitar BaSO₄ insoluble, y desflocular primero con Na₂CO₃ y ajustar al final con Na₂SiO₃",
      "Añadir polifosfatos porque nunca pierden efecto con el tiempo ni dejan residuos vítreos",
      "Añadir exceso de CMC junto con agua dura rica en Ca²⁺"
    ],
    correctIndex: 1,
    explanation: "Las sales de bario precipitan BaSO₄ insoluble evitando eflorescencias; en porcelana el orden obligatorio es añadir primero carbonato de sodio y realizar el ajuste final con silicato de sodio."
  },
  {
    id: "q-b2-3",
    block: "b2",
    question: "Durante una colada en molde de yeso, las piezas salen blandas, con alta humedad, el desagüe es lento e incompleto y el secado resulta lento. ¿Qué parámetro está fuera de control?",
    options: [
      "Viscosidad demasiado baja",
      "Tixotropía demasiado baja",
      "Tixotropía demasiado elevada",
      "Exceso de agua en un prensado en seco"
    ],
    correctIndex: 2,
    explanation: "Una tixotropía demasiado elevada produce moldeado rápido, pero al gelificar excesivamente en reposo causa desagüe lento e incompleto, piezas blandas/húmedas y secado lento."
  },
  {
    id: "q-b2-4",
    block: "b2",
    question: "¿Qué diferencia funcional explica que la CMC pierda su efecto ligante en un esmalte con muchas sales disueltas (agua dura), mientras la Metilcelulosa (MC) sí funciona?",
    options: [
      "La CMC reacciona con cationes divalentes y trivalentes formando sales insolubles y provocando floculación",
      "La CMC solo funciona en disolventes orgánicos de serigrafía",
      "La MC reacciona con Ca²⁺ aumentando el potencial zeta por encima de 0.5 V",
      "La CMC evapora instantáneamente durante la molienda"
    ],
    correctIndex: 0,
    explanation: "La CMC es sensible a cationes 2+ y 3+ (agua dura), con los que forma sales insolubles provocando floculación; en esmaltes con muchas sales disueltas se emplea metilcelulosa."
  },
  {
    id: "q-b2-5",
    block: "b2",
    question: "¿Cuál rango de contenido de agua/humedad corresponde respectivamente a Prensado en seco automatizado, Extrusión plástica y Colada en barbotina?",
    options: [
      "10–15 % / 30–50 % / 50–70 %",
      "0–4 % / 15–25 % / 30–50 %",
      "15–25 % / 0–4 % / 10–15 %",
      "0–4 % / 5–10 % / 15–25 %"
    ],
    correctIndex: 1,
    explanation: "Prensado en seco automatizado: 0–4% humedad (5–10% agua en tablas de pastas revestimiento); extrusión plástica: 15–25% agua; colada en barbotina: 30–50% agua."
  },
  {
    id: "q-b2-6",
    block: "b2",
    question: "Al comparar compactación uniaxial frente a compactación isostática en frío (CIP), ¿cuál afirmación es verdadera?",
    options: [
      "La uniaxial no presenta gradientes de densidad cuando aumenta la relación L/D",
      "El CIP utiliza molde elastomérico sellado, logra densidad uniforme, elimina la fricción de pared y no requiere aglutinantes orgánicos ni lubricantes",
      "El CIP tiene mejor control dimensional y mayor velocidad de producción que la uniaxial",
      "El CIP aplica temperatura y presión simultáneas en autoclave sobre cápsulas metálicas"
    ],
    correctIndex: 1,
    explanation: "El CIP presuriza isostáticamente mediante un fluido sobre un molde elastomérico, evitando fricción de pared rígida y prescindiendo de ligantes/lubricantes, aunque con menor precisión dimensional."
  },
  {
    id: "q-b2-7",
    block: "b2",
    question: "En compactación uniaxial, el defecto conocido como laminación se explica principalmente por:",
    options: [
      "Un exceso de defloculante Na₂SiO₃ que forma aureolas",
      "La recuperación elástica diferencial (springback) combinada con la fricción pared–polvo y expansión lateral al salir de la matriz en piezas con baja resistencia en verde",
      "La pirólisis de una esponja de poliuretano que deja filamentos huecos",
      "La orientación paralela de las arcillas al pasar por una boquilla de tornillo sinfín"
    ],
    correctIndex: 1,
    explanation: "Cuando hay baja resistencia en verde y alta presión de extracción, los esfuerzos diferenciales por springback y fricción de pared generan grietas laminares perpendiculares a la dirección de prensado."
  },
  {
    id: "q-b2-8",
    block: "b2",
    question: "En el proceso de Moldeo por Inyección de Cerámicos (PIM/CIM), el orden correcto de estados e intermedios es:",
    options: [
      "Pieza en marrón → inyección → debinding → pieza en verde → sinterización",
      "Inyección → pieza en verde → debinding (eliminación de ligante) → pieza en marrón → sinterización",
      "Prensado CIP → pieza en marrón → impregnación con resina → sinterización",
      "Inyección → sinterización → debinding → pieza en verde"
    ],
    correctIndex: 1,
    explanation: "Tras inyectar el polvo con ligante termoplástico se obtiene la pieza en verde; al remover el ligante (debinding) queda la pieza en marrón, lista para sinterizar."
  },
  {
    id: "q-b2-9",
    block: "b2",
    question: "En extrusión de pastas arcillosas, ¿qué ocurre al aumentar la velocidad de salida de la pasta por la boquilla?",
    options: [
      "Disminuye la orientación de las partículas laminares y aumenta la contracción de secado",
      "Las partículas laminares se orientan en menor grado y generan porosidad cerrada",
      "Aumenta la orientación paralela al flujo de las partículas laminares, lo que conlleva menor humedad y menor contracción de secado",
      "Se invierte el cuarzo a cristobalita por fricción en el tornillo sinfín"
    ],
    correctIndex: 2,
    explanation: "A mayor velocidad de salida se intensifica la orientación de las partículas laminares paralelas al flujo, disminuyendo el contenido de humedad y la contracción durante el secado."
  },
  {
    id: "q-b2-10",
    block: "b2",
    question: "Según el modelo de Gibson y Ashby para espumas cerámicas y las rutas de procesamiento, es correcto afirmar que:",
    options: [
      "Tanto el módulo E* como la resistencia σ* escalan con (ρ*/ρₛ)²",
      "E*/Eₛ escala con (ρ*/ρₛ)² y σ*/σₛ escala con (ρ*/ρₛ)^(3/2); además la espumación directa y el gelcasting superan en resistencia a la replicación porque sus filamentos son densos",
      "La replicación de esponja polimérica da la mayor resistencia mecánica porque deja filamentos huecos",
      "Los macroporos se definen como poros menores a 2 nm"
    ],
    correctIndex: 1,
    explanation: "En Gibson–Ashby el módulo escala cuadráticamente (ρ*/ρₛ)² y la resistencia/tenacidad con exponente 3/2. La réplica polimérica deja filamentos huecos y microgrietas tras quemar el PU, por lo que resiste menos que la espumación directa o el gelcasting."
  }
);

window.STUDY_DATA.traps.push(
  {
    id: "tr-b1-1",
    block: "b1",
    title: "Puentes de H en Montmorillonita vs. Caolinita",
    myth: "«Como todas las arcillas tienen grupos OH, todas forman puentes de hidrógeno entre sus láminas.»",
    truth: "FALSO. Solo la caolinita (1:1) expone una cara de OH (gibsita) frente a otra de sílice. En la montmorillonita (2:1) la gibsita queda emparedada entre dos capas de sílice: las superficies externas son solo O–Si y se unen únicamente por Van der Waals."
  },
  {
    id: "tr-b1-2",
    block: "b1",
    title: "Mica moscovita e Illita no son intercambiables con Caolín",
    myth: "«La mica es una arcilla muy plástica porque tiene estructura laminar 2:1.»",
    truth: "FALSO. La diap. 37 aclara explícitamente que las micas NO son arcillas y NO producen una masa plástica al añadirles agua (sus iones K⁺ fijan fuertemente las láminas). La illita sí contamina arcillas refractarias y es difícil de separar por su tamaño fino."
  },
  {
    id: "tr-b1-3",
    block: "b1",
    title: "Polimorfos del Grupo Caolín vs. Silimanita",
    myth: "«Nacrita, dickita y halloysita tienen distinta composición química.»",
    truth: "FALSO. Todas tienen la misma fórmula estructural Al₂(OH)₄·Si₂O₅ y solo difieren en el apilamiento. (Por su parte, Silimanita, Kianita y Andalucita son polimorfos de Al₂SiO₅ que al calentarse forman mullita + sílice)."
  },
  {
    id: "tr-b1-4",
    block: "b1",
    title: "Overdoping con NaOH vs. Na₂SiO₃",
    myth: "«Cuanto más NaOH añada a una barbotina arcillosa, mayor será la repulsión entre partículas.»",
    truth: "FALSO. Pasado un óptimo, el exceso de NaOH suprime la ionización de la arcilla sódica y cae el potencial zeta (overdoping), provocando reagregación. El silicato de sodio (coloide protector) evita este efecto."
  },
  {
    id: "tr-b1-5",
    block: "b1",
    title: "Inversiones vs. Conversiones de la sílice",
    myth: "«La transformación de cuarzo a cristobalita ocurre instantáneamente a 573 °C.»",
    truth: "FALSO. Pasar de cuarzo a cristobalita o tridimita es una CONVERSIÓN (rompe enlaces, muy lenta). A 573 °C ocurre la INVERSIÓN α-cuarzo ⇌ β-cuarzo (0.45%), y entre 220–280 °C la inversión de cristobalita (1%), ambas instantáneas."
  },
  {
    id: "tr-b1-6",
    block: "b1",
    title: "Ladrillo de sílice super-resistente vs. Arcilla refractaria",
    myth: "«El ladrillo de sílice super-resistente se diferencia principalmente por tener un punto de fusión mucho mayor.»",
    truth: "FALSO. La diap. 15 subraya que su diferencia principal respecto al ladrillo normal no es su refractariedad sino su habilidad para soportar cargas a altas temperaturas. Y los de arcilla refractaria (30–45% Al₂O₃) pierden carga en caliente por su fase vítrea."
  },
  {
    id: "tr-b1-7",
    block: "b1",
    title: "Porosidad en refractarios aislantes",
    myth: "«Un refractario poroso resiste mejor escorias y gases calientes.»",
    truth: "FALSO. La porosidad reduce las pérdidas de calor (aislante), pero disminuye la resistencia al ataque químico (las escorias y gases penetran los poros), la resistencia a la erosión y la capacidad de carga."
  },
  {
    id: "tr-b2-1",
    block: "b2",
    title: "Límites de la ecuación de Einstein (ηᵣ = 1 + 2.5c)",
    myth: "«La ecuación de Einstein sirve para predecir la viscosidad de barbotinas arcillosas al 60 % de sólidos.»",
    truth: "FALSO. Solo vale para suspensiones MUY DILUIDAS de partículas no atractivas, esféricas, rígidas y uniformes. Las arcillas son laminares, atractivas y pierden el comportamiento newtoniano a bajas concentraciones."
  },
  {
    id: "tr-b2-2",
    block: "b2",
    title: "Orden de adición de desfloculantes en porcelana",
    myth: "«Da igual añadir primero silicato de sodio o carbonato de sodio.»",
    truth: "FALSO. En porcelana se añade primero Na₂CO₃ y el ajuste final se realiza con Na₂SiO₃."
  },
  {
    id: "tr-b2-3",
    block: "b2",
    title: "Eflorescencias (BaCO₃) vs. Agua dura en CMC",
    myth: "«Para evitar floculación de la CMC en agua dura se añade BaCl₂.»",
    truth: "FALSO. BaCO₃ o BaCl₂ precipitan sulfatos solubles como BaSO₄ para evitar EFLORESCENCIAS. En cambio, la CMC flocula precisamente frente a cationes divalentes/trivalentes; si el esmalte tiene muchas sales disueltas se cambia a Metilcelulosa (MC)."
  },
  {
    id: "tr-b2-4",
    block: "b2",
    title: "Tixotropía muy alta vs. Tixotropía muy baja en colada",
    myth: "«Tixotropía muy alta significa que la barbotina escurre demasiado rápido dejando lágrimas.»",
    truth: "FALSO, es al revés. Tixotropía muy alta = moldeado rápido pero desagüe lento e incompleto y piezas blandas/húmedas. Las carreras y lágrimas con desagüe fácil ocurren cuando la tixotropía es muy baja."
  },
  {
    id: "tr-b2-5",
    block: "b2",
    title: "Porcentaje de agua en prensado en seco vs. húmedo",
    myth: "«Prensado en húmedo lleva 30–50 % de agua.»",
    truth: "FALSO. 30–50% es para colada en barbotina. El prensado en seco automatizado usa 0–4% de humedad (5–10% agua en tablas de pastas revestimiento), el prensado en húmedo 10–15% y la extrusión 15–25%."
  },
  {
    id: "tr-b2-6",
    block: "b2",
    title: "End capping / Laminación y necesidad de ligantes en CIP",
    myth: "«En CIP es indispensable añadir estearatos y PVA para reducir la fricción con la pared del molde.»",
    truth: "FALSO. El CIP usa un molde elastomérico flexible rodeado de fluido presurizante; no hay matriz rígida ni fricción de pared, por lo que prescinde de aglutinantes y lubricantes."
  },
  {
    id: "tr-b2-7",
    block: "b2",
    title: "Resistencia de espumas por replicación vs. espumación directa/gelcasting",
    myth: "«A igual porosidad, la réplica de esponja de poliuretano es la más resistente.»",
    truth: "FALSO. Al quemarse el polímero de la esponja quedan filamentos huecos y microgrietas. La espumación directa y el gelcasting producen filamentos/paredes densas y mayor resistencia mecánica."
  }
);

window.STUDY_DATA.formulas.push(
  {
    id: "f-b1-1",
    block: "b1",
    title: "Potencial Zeta (Teoría de la doble capa)",
    eq: "ζ = (4 · π · e · d) / D",
    notes: "e: densidad de carga superficial · d: espesor de la doble capa · D: constante dieléctrica del líquido. Estabilidad coloidal requiere |ζ| ≥ 0.02 V."
  },
  {
    id: "f-b1-2",
    block: "b1",
    title: "Precipitación de sulfatos solubles (Eflorescencias)",
    eq: "MSO₄ + BaCO₃ → MCO₃ + BaSO₄ ↓",
    notes: "M = Na, K, Mg, Ca. También se emplea BaCl₂ para precipitar BaSO₄ insoluble."
  },
  {
    id: "f-b2-1",
    block: "b2",
    title: "Ecuación de Einstein (Viscosidad relativa)",
    eq: "ηᵣ = η / η₀ = 1 + 2.5 · c",
    notes: "Válida solo para suspensiones muy diluidas de partículas esféricas, rígidas, uniformes y no atractivas."
  },
  {
    id: "f-b2-2",
    block: "b2",
    title: "Escalamiento de Gibson y Ashby (Espumas cerámicas)",
    eq: "E*/Eₛ ∝ (ρ*/ρₛ)²    |    σ*/σₛ , K_IC* ∝ (ρ*/ρₛ)^(3/2)",
    notes: "ρ*/ρₛ es la densidad relativa del sólido celular frente al sólido denso."
  }
);
