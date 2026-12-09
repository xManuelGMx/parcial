window.STUDY_DATA = window.STUDY_DATA || {
  blocks: [],
  flashcards: [],
  questions: [],
  traps: [],
  formulas: []
};

window.STUDY_DATA.blocks.push(
  {
    id: "b3",
    number: 3,
    title: "Bloque 3: Sinterización y Ceramografía",
    shortTitle: "Sinterización y Ceramografía",
    chipClass: "chip-b3",
    sources: "Sinterización.pdf (72 diap.) · ceramografia.pdf (98 diap.)",
    description: "Secado, fuerza motriz, Kelvin–Thompson, mecanismos densificantes vs. no densificantes, crecimiento de grano y solute drag, fase líquida/vitrificación, preparación ceramográfica, ataque térmico vs. químico, SEM/TEM, artefactos y Mendelson.",
    submodules: [
      {
        id: "b3-m1",
        title: "3.1 Secado, fuerza motriz de sinterización, defectos y Kelvin–Thompson",
        lead: "La sinterización es una transición activada térmicamente impulsada por la disminución de la energía libre superficial (ΔG < 0), cuya cinética depende del transporte de masa asistido por defectos cristalinos.",
        boxes: [
          {
            title: "Secado previo y 3 fuentes de fuerza motriz",
            bullets: [
              "<strong>Secado:</strong> obligatorio (salvo prensado en seco) para evitar expulsión violenta de vapor, grietas y rotura al cocer. Contracción: <code>%C = (L_h − L_s) / L_h × 100%</code>; ocurre mientras hay agua entre partículas y <strong>cesa cuando las partículas hacen contacto</strong>.",
              "<strong>Velocidad inicial de secado:</strong> independiente de la humedad interna del cuerpo; depende de la <strong>humedad relativa</strong> y la <strong>temperatura del medio</strong>.",
              "<strong>Fuerza motriz 1 — Curvatura superficial:</strong> <code>Eₛ = 3·γ_sv·Vₘ / a</code> (disminución de área superficial).",
              "<strong>Fuerza motriz 2 — Presión aplicada:</strong> <code>W = pₐ·Vₘ</code> (ej. HP / HIP).",
              "<strong>Fuerza motriz 3 — Reacción química:</strong> <code>ΔG° = −RT·ln(K_eq)</code>."
            ]
          },
          {
            title: "Control de defectos y física del cuello (Kelvin–Thompson)",
            bullets: [
              "<strong>Variables que controlan defectos puntuales:</strong> temperatura (<code>T</code>), presión parcial de oxígeno (<code>p_O₂</code>) y dopantes (<em>aliovalentes</em> donadores/aceptores o <em>isovalentes</em>).",
              "<strong>Ecuación de Kelvin (presión de vapor):</strong> <code>ln(P/P₀) = (2γVₘ / RT)·Cₘ</code> (superficie convexa tiene mayor presión de vapor).",
              "<strong>Ecuación Kelvin–Thompson (vacancias):</strong> <code>ln(C/C_v) = −(γVₘ / RT)·(1/r₁ + 1/r₂)</code>.",
              "<strong>Dirección de flujo en el cuello:</strong> la superficie <strong>cóncava</strong> del cuello tiene <strong>ALTA concentración de vacancias</strong>, mientras la superficie <strong>convexa</strong> de la partícula tiene <strong>BAJA concentración de vacancias</strong> → las <strong>vacancias fluyen desde el cuello</strong> hacia la superficie/borde de grano y los <strong>átomos fluyen hacia el cuello</strong>."
            ]
          }
        ],
        trap: "Trampa clásica de Kelvin–Thompson: en el cuello (superficie cóncava) NO hay menos vacancias, hay MÁS vacancias (esfuerzos de tracción). Por eso las vacancias salen del cuello hacia la partícula o el borde de grano, mientras los átomos migran en sentido opuesto hacia el cuello."
      },
      {
        id: "b3-m2",
        title: "3.2 Etapas, mecanismos densificantes vs. no densificantes y crecimiento de grano",
        lead: "Todos los mecanismos forman cuello y reducen área superficial, pero solo los que remueven material del borde de grano acercan los centros de las partículas y producen contracción real (densificación).",
        boxes: [
          {
            title: "Etapas de la sinterización (Reed)",
            bullets: [
              "<strong>Etapa Inicial (X/D &lt; 0.3):</strong> suavizado superficial, formación de límites de grano, crecimiento de cuellos según modelo de dos esferas <code>(X/D)ⁿ = B·t / Dᵐ</code>; porosidad cae &lt; 12 %.",
              "<strong>Etapa Intermedia (70–92 % DT):</strong> contracción de red de poros abiertos interceptados por límites de grano (modelo de canal de poros); poros se redondean y aíslan; crecimiento de grano lento.",
              "<strong>Etapa Final 1 (&gt;92 % DT, o &gt;85 % en heterogéneos):</strong> poros aislados en bordes de grano; eliminación progresiva.",
              "<strong>Etapa Final 2:</strong> crecimiento rápido/anormal de grano; los poros quedan atrapados dentro de granos grandes y su contracción se vuelve lentísima."
            ]
          },
          {
            title: "Crecimiento de grano, Ostwald, solute drag y mapas microestructurales",
            bullets: [
              "<strong>Crecimiento de grano y Maduración de Ostwald:</strong> <code>Gᵐ = G₀ᵐ + Kt</code> y <code>(r*)ᵐ = (r₀*)ᵐ + Kt</code>. Granos/partículas pequeños se disuelven y los grandes crecen → reduce curvatura (fuerza motriz) y alarga distancias de difusión, estancando la densificación.",
              "<strong>Ángulo dihedral (ψ) y poros:</strong> un poro con caras cóncavas se contrae; con caras convexas crece (depende de ψ y del número de coordinación del poro).",
              "<strong>Arrastre de soluto (Solute drag):</strong> dopantes segregados en bordes de grano (ej. MgO en Al₂O₃) reducen la movilidad del borde (<code>M_b' = D_b·Ω / (4kT·δ_gb·β·C₀)</code>) evitando que el borde se separe del poro.",
              "<strong>Mapas microestructurales (G vs. 2r):</strong> para alcanzar densidad teórica completa, la trayectoria de sinterización NO debe entrar en la región de separación poro–borde de grano."
            ]
          }
        ],
        table: {
          headers: ["Tipo de mecanismo", "Mecanismos incluidos", "Efecto sobre el cuello", "Efecto sobre la contracción / densidad"],
          rows: [
            ["NO densificantes (solo engrosamiento)", "1. Difusión superficial · 2. Difusión en volumen desde la superficie · 3. Evaporación–condensación", "Forman cuello y redondean poros", "SIN contracción (no acercan centros de partículas). Si dominan → piezas porosas"],
            ["DENSIFICANTES (remueven masa del borde)", "4. Difusión en borde de grano · 5. Difusión en volumen desde el borde de grano · 6. Flujo plástico / viscoso", "Forman cuello y cierran poros", "CON contracción real (acercan centros). Si dominan → piezas densas"]
          ]
        },
        diagramId: "sintering-paths",
        trap: "La difusión en volumen aparece en AMBAS listas: si la fuente de átomos es la SUPERFICIE libre, NO densifica (solo engrosa); si la fuente es el BORDE DE GRANO, SÍ densifica porque acerca los centros de las partículas."
      },
      {
        id: "b3-m3",
        title: "3.3 Sinterización en fase líquida, vitrificación y técnicas avanzadas",
        lead: "Añadir una fase líquida acelera el transporte de masa por fuerzas capilares y difusión rápida; en cerámicos tradicionales con >25 % de líquido domina la vitrificación por flujo viscoso.",
        boxes: [
          {
            title: "Sinterización en fase líquida vs. Vitrificación",
            bullets: [
              "<strong>3 requisitos de fase líquida:</strong> (1) líquido presente a T_sint, (2) buen mojado del sólido (ángulo dihedral bajo: <code>γ_ss = 2γ_SL·cos(ψ/2)</code>; penetración completa si <code>γ_ss / γ_SL = 2</code>), y (3) solubilidad apreciable del <strong>sólido en el líquido</strong>.",
              "<strong>4 etapas en fase líquida:</strong> (1) fusión y redistribución → (2) <strong>rearreglo</strong> por fuerzas capilares → (3) <strong>solución–precipitación</strong> → (4) <strong>densificación final / maduración de Ostwald</strong>.",
              "<strong>Alerta de solubilidad inversa:</strong> si el líquido se disuelve en el sólido (en lugar del sólido en el líquido), puede generar hinchamiento (<em>swelling</em>).",
              "<strong>Vitrificación:</strong> gran volumen de líquido (<strong>&gt;25 %</strong> del sólido inicial) que rellena poros por <strong>flujo viscoso</strong> (ecuaciones de Frenkel: <code>x/r = (3σ/2ηr)^(1/2)·t^(1/2)</code> y <code>ΔV/V₀ = 3ΔL/L₀ = (9σ/4ηr)·t</code>)."
            ]
          },
          {
            title: "Técnicas no convencionales (grano fino/nano, menor T y t)",
            bullets: [
              "<strong>Prensado en caliente (HP / HIP):</strong> añade presión externa para acelerar flujo plástico y difusión desde borde de grano.",
              "<strong>SPS (Spark Plasma Sintering):</strong> descargas eléctricas entre partículas bajo presión uniaxial que limpian la capa de óxido superficial, activan la superficie y densifican muy rápido preservando tamaño de grano fino/nano.",
              "<strong>Sinterización por Microondas (MWS):</strong> calentamiento volumétrico rápido desde el interior, menor consumo energético, grano fino y alta densidad."
            ]
          }
        ],
        trap: "En fase líquida la condición correcta de solubilidad es que el SÓLIDO sea soluble en el LÍQUIDO (para que ocurra solución–precipitación). Si ocurre al revés (el líquido difunde hacia el sólido), se produce hinchamiento (swelling) en vez de contracción."
      },
      {
        id: "b3-m4",
        title: "3.4 Ceramografía: preparación, ataque, microscopía, artefactos y Mendelson",
        lead: "Las propiedades de un cerámico dependen de su arreglo microestructural (fases, porosidad abierta/cerrada, tamaño y orientación de grano), el cual exige preparación cuidadosa para evitar artefactos.",
        boxes: [
          {
            title: "Preparación, ataque y microscopía (Óptica, SEM, TEM)",
            bullets: [
              "<strong>Sección delgada (luz transmitida):</strong> espesor <strong>0.015–0.030 mm</strong> (15–30 μm); permite luz polarizada/birrefringencia, pero sufre superposición si el grano &lt; espesor de lámina.",
              "<strong>Sección pulida (luz reflejada, máx. ~2000×):</strong> 7 etapas: corte con disco de diamante → <strong>impregnación al vacío</strong> con resina → nuevo corte → montaje → esmerilado → pulido grueso (diamante 6/3 μm) → pulido fino (1 μm y <strong>sílice coloidal 0.05 μm</strong>) + <strong>baño ultrasónico</strong> entre pasos.",
              "<strong>Ataque químico vs. térmico:</strong> el químico (ej. H₃PO₄ en Al₂O₃, HF en silicatos, <strong>Murakami</strong> en SiC/ZrN) puede atacar de forma desigual según fase/orientación. El <strong>ataque térmico</strong> (~100–200 °C bajo T_sint) forma surcos uniformes revelando casi todos los bordes.",
              "<strong>SEM (20×–100,000×):</strong> ideal para topografía/fracturas (SEI topografía, BEI número atómico, EDS química); requiere recubrimiento conductor (<strong>Au o C</strong>) porque los cerámicos acumulan carga electrostática. <strong>TEM/HREM:</strong> escala nm; requiere <strong>adelgazamiento iónico (ion thinning)</strong> + C."
            ]
          },
          {
            title: "Artefactos, porosidad, porcelana triaxial y Mendelson",
            bullets: [
              "<strong>Artefactos típicos:</strong> <strong>pull-outs</strong> (arrancamiento de granos por pulido agresivo/breve → cavidades de bordes angulosos que sobreestiman porosidad), <strong>poros taponados</strong> (residuos; se quitan con ultrasonido) y <strong>reflexiones subsuperficiales</strong> (en ZrO₂ translúcida; se suprimen con capa fina de Au en DIC).",
              "<strong>Porosidad total:</strong> <code>fₚ = 1 − ρ_b / ρ_t</code>. A igual % total, poros esféricos aislados en matriz sólida continua reducen mucho menos la conductividad que partículas sólidas aisladas en matriz porosa continua.",
              "<strong>Porcelana triaxial (&gt;1400 °C):</strong> <strong>mullita primaria fina</strong> en relictos de arcilla, <strong>agujas de mullita secundaria</strong> en relictos de feldespato, y <strong>borde/anillo de solución rico en sílice</strong> rodeando al cuarzo residual.",
              "<strong>Método de Mendelson (tamaño de grano):</strong> trazar ≥ 5 líneas aleatorias de longitud <code>L₀</code>, contar intersecciones <code>n</code>, corregir por magnificación <code>N_L⁰ = n / (L₀ / M₀)</code>, obtener <code>L̄ = 1 / N_L⁰</code> y multiplicar por <strong>1.570</strong>: <code>D̄ = 1.570 · L̄</code>."
            ]
          }
        ],
        table: {
          headers: ["Técnica / Concepto", "Característica diferencial clave"],
          rows: [
            ["Óptica Transmitida", "Sección delgada 15–30 μm; luz polarizada distingue cristalino birrefringente de vidrio amorfo"],
            ["Óptica Reflejada (BF / DIC)", "Máx. ~2000×; sin rayas/hoyos/relieve (salvo DIC con SiO₂ coloidal)"],
            ["SEM (SEI / BEI / EDS)", "No exige superficie plana (fracturas); recubrir con Au o C contra carga electrostática"],
            ["TEM / HREM", "Escala nm (ej. fase amorfa en unión triple Si₃N₄–SiC); preparación por ion thinning"]
          ]
        },
        trap: "En ceramografía hay dos trampas numéricas y una visual: (1) En Mendelson NO olvides dividir L₀ entre la magnificación M₀ y multiplicar L̄ por 1.570; (2) la sección delgada mide 0.015–0.030 mm (15–30 μm); (3) los pull-outs tienen bordes angulosos y sobreestiman la porosidad, mientras los poros taponados la subestiman si falta ultrasonido."
      }
    ]
  },
  {
    id: "b4",
    number: 4,
    title: "Bloque 4: Cemento",
    shortTitle: "Cemento",
    chipClass: "chip-b4",
    sources: "Cemento.pdf (24 págs. / ~68 diap.)",
    description: "Horno rotatorio y secuencia térmica, las 4 fases del clinker, ecuaciones de Bogue (umbral 0.64), hidratación y rol del yeso (etringita → monosulfoaluminato), tipos ASTM I–V, límites de durabilidad, adiciones y aditivos.",
    submodules: [
      {
        id: "b4-m1",
        title: "4.1 Fabricación, horno rotatorio, fases del clinker y ecuaciones de Bogue",
        lead: "El cemento Portland es un ligante hidráulico artificial obtenido al moler clinker (nódulos sinterizados a ~1480 °C a partir de caliza y arcillas) junto con 5–7 % de yeso.",
        boxes: [
          {
            title: "Secuencia térmica en el horno rotatorio (p. 6)",
            bullets: [
              "<strong>20–100 °C:</strong> evaporación de H₂O libre · <strong>100–300 °C:</strong> agua físicamente absorbida.",
              "<strong>400–900 °C:</strong> remoción de OH estructurales de arcillas · <strong>&gt;500 °C:</strong> cambio estructural en sílice.",
              "<strong>600–900 °C:</strong> disociación de carbonatos (CaCO₃ → CaO + CO₂).",
              "<strong>&gt;800 °C:</strong> formación de <strong>belita (C₂S)</strong> · <strong>&gt;1250 °C:</strong> formación de <strong>alita (C₃S)</strong>.",
              "<strong>&gt;1260 °C:</strong> aparición de fase líquida · <strong>~1450 °C:</strong> reacción completa y recristalización de alita/belita · <strong>1300–1240 °C (enfriamiento):</strong> cristalización de la fase líquida."
            ]
          },
          {
            title: "Ecuaciones de Bogue: el criterio crítico %Fe₂O₃ / %Al₂O₃",
            bullets: [
              "<strong>Caso 1 — Si <code>%Fe₂O₃ / %Al₂O₃ ≥ 0.64</code>:</strong> coexisten las 4 fases:<br><code>C₃S = 4.071(%CaO) − 7.6(%SiO₂) − 6.718(%Al₂O₃) − 1.43(%Fe₂O₃) − 2.852(%SO₃)</code><br><code>C₃S_neto = C₃S − 4.07(%CaO_libre)</code><br><code>C₂S = 2.867(%SiO₂) − 0.7544(%C₃S)</code><br><code>C₃A = 2.65(%Al₂O₃) − 1.692(%Fe₂O₃)</code><br><code>C₄AF = 3.043(%Fe₂O₃)</code>",
              "<strong>Caso 2 — Si <code>%Fe₂O₃ / %Al₂O₃ &lt; 0.64</code>:</strong> <strong>desaparece el C₃A</strong> y se forma la solución sólida <code>ss(C₄AF + C₂F)</code>:<br><code>ss(C₄AF + C₂F) = 2.1(%Al₂O₃) + 1.702(%Fe₂O₃)</code><br><code>C₃S = 4.071(%CaO) − 7.6(%SiO₂) − 4.479(%Al₂O₃) − 2.859(%Fe₂O₃) − 2.852(%SO₃)</code>"
            ]
          }
        ],
        table: {
          headers: ["Fase del clinker", "Nombre / Color microscópico", "Velocidad y contribución mecánica", "Calor de hidratación", "Estabilidad química"],
          rows: [
            ["C₃S (3CaO·SiO₂)", "Alita · cristales marrones", "Fraguado y resistencia rápidos (alta contribución antes de 72 h)", "Alto (110–120 cal/g)", "Buena"],
            ["C₂S (2CaO·SiO₂)", "Belita · cristales azules", "Fraguado y resistencia lentos (alta contribución desde 7 días)", "Bajo/regular (20–60 cal/g)", "Muy buena (libera menos Ca(OH)₂ que C₃S)"],
            ["C₃A (3CaO·Al₂O₃)", "Celita · cristales grises", "Fraguado casi instantáneo; poca contribución final", "Muy alto (185–207 cal/g)", "MALA (muy vulnerable a sulfatos)"],
            ["C₄AF (4CaO·Al₂O₃·Fe₂O₃)", "Felita / Ferrito · cristales blancos", "Fraguado lento; contribución mecánica muy baja", "Bajo (40–70 cal/g)", "Alta (útil en ambientes agresivos)"]
          ]
        },
        trap: "En Bogue hay dos errores típicos: (1) aplicar las ecuaciones estándar cuando %Fe₂O₃ / %Al₂O₃ < 0.64 (ahí el C₃A es CERO, aparece ss(C₄AF+C₂F) y cambian los coeficientes de Al₂O₃ y Fe₂O₃ en C₃S); (2) olvidar restar 4.07(%CaO_libre) para obtener C₃S_neto."
      },
      {
        id: "b4-m2",
        title: "4.2 Hidratación, papel del yeso, tipos ASTM I–V, durabilidad, adiciones y aditivos",
        lead: "La hidratación forma un gel resistente (tobermorita C-S-H), una reserva alcalina protectora (portlandita) y fases sulfoaluminosas controladas por el yeso.",
        boxes: [
          {
            title: "Productos de hidratación y papel del yeso (CaSO₄·2H₂O)",
            bullets: [
              "<strong>Tobermorita gel (C-S-H, ~70 %, &lt;1 μm):</strong> principal responsable de la <strong>resistencia mecánica</strong> y adherencia.",
              "<strong>Portlandita (Ca(OH)₂, 15–20 %, &gt;1 μm):</strong> mantiene la <strong>reserva alcalina (pH 12–13)</strong> que protege al acero de refuerzo frente a la corrosión. El C₃S libera 3 moles de Ca(OH)₂ por cada 2 moles, frente a solo 1 mol del C₂S.",
              "<strong>Etringita (10–15 %, &gt;1 μm):</strong> agujas que aportan cohesión temprana, pero su crecimiento tardío orientado (ataque por sulfatos) provoca expansión y fisuración.",
              "<strong>Mecanismo del yeso:</strong> retarda el fraguado instantáneo del C₃A formando inicialmente un recubrimiento protector de <strong>etringita</strong>. Cuando se agota el sulfato, el C₃A excedente transforma la etringita en <strong>monosulfoaluminato</strong>."
            ]
          },
          {
            title: "Durabilidad (límites químicos), Adiciones vs. Aditivos",
            bullets: [
              "<strong>CaO libre ≤ 2 %:</strong> exceso por calcinación insuficiente causa expansión y desintegración; déficit da clinker muy duro y poco reactivo.",
              "<strong>MgO ≤ 6 %:</strong> hidratación muy lenta → expansión tardía posfraguado y fractura.",
              "<strong>Álcalis totales ≤ 0.6 %:</strong> calculados como <code>%Na₂O + 0.658·%K₂O</code>; su exceso provoca reacción álcali–sílice con agregados reactivos.",
              "<strong>Adiciones (reemplazan clinker):</strong> <em>Escoria de alto horno</em> (hidraulicidad latente; criterio <code>(%CaO+%MgO+%Al₂O₃)/%SiO₂ ≤ 1</code>), <em>humo de sílice</em> (~100× más fino, efecto filler y puzolánico), <em>cenizas volantes</em> y <em>nanosílice</em>.",
              "<strong>Aditivos (pequeños %):</strong> acelerantes (2–4 %, ej. CaCl₂), retardantes (0.1–1.5 %, azúcares/lignosulfonatos), dispersantes (0.2–2.5 %), extendedores/reductores de densidad, pérdida de fluidos (HEC), antiespumantes."
            ]
          }
        ],
        table: {
          headers: ["Tipo de cemento", "Rasgo composicional clave", "Propiedad y aplicación principal"],
          rows: [
            ["ASTM Tipo I", "~48% C₃S, 28% C₂S, 12% C₃A, 8% C₄AF", "Uso común en construcción general"],
            ["ASTM Tipo II", "C₃A ≤ 8 % (ej. ~7.5 %)", "Moderado calor de hidratación y resistencia moderada a sulfatos (obras marinas/contención)"],
            ["ASTM Tipo III", "Mayor finura, alto C₃S (~57 %) y C₃A (~11 %)", "Alta resistencia inicial (desencofrado rápido)"],
            ["ASTM Tipo IV", "Alto C₂S (~52 %) y C₄AF (~14 %); bajo C₃S (~20 %) y C₃A (~6 %)", "Bajo calor de hidratación, fraguado lento; estructuras masivas (presas)"],
            ["ASTM Tipo V", "C₃A &lt; 5 % (ej. ~4.5 %) y alto C₄AF (~16 %)", "Alta resistencia a sulfatos (suelos/aguas sulfatadas)"],
            ["Blanco / API / Alta Alúmina", "Blanco: bajo Fe/Mn · API: bajo C₃A, grueso · Alta alúmina: refractario", "API para pozos petroleros (altas P y T); Alta alúmina debe mantenerse frío las primeras 24 h"]
          ]
        },
        diagramId: "cement-calorimetry",
        trap: "El yeso NO acelera el endurecimiento: RETARDA el fraguado instantáneo del C₃A creando una barrera de etringita que luego pasa a monosulfoaluminato. Además, el orden de calor de hidratación es C₃A > C₃S > C₄AF > C₂S."
      }
    ]
  }
);

window.STUDY_DATA.flashcards.push(
  {
    id: "fc-b3-1",
    block: "b3",
    front: "¿Cuáles son las 3 fuentes de fuerza motriz de la sinterización y de qué depende la velocidad inicial de secado?",
    back: "Fuerzas motrices: (1) curvatura superficial (Eₛ = 3γ_sv·Vₘ/a), (2) presión aplicada (W = pₐVₘ) y (3) reacción química (ΔG° = -RT ln K_eq). La velocidad inicial de secado depende de la humedad relativa y T del medio (no de la humedad interna).",
    note: "La contracción en secado cesa en cuanto las partículas hacen contacto."
  },
  {
    id: "fc-b3-2",
    block: "b3",
    front: "Según Kelvin–Thompson, ¿dónde es mayor la concentración de vacancias (cuello cóncavo vs. partícula convexa) y hacia dónde fluyen vacancias y átomos?",
    back: "La concentración de vacancias es MAYOR en el cuello cóncavo. Por ello las vacancias fluyen desde el cuello hacia la superficie/borde de grano, y los átomos fluyen hacia el cuello.",
    note: "ln(C/C_v) = -(γVₘ/RT)(1/r₁ + 1/r₂)."
  },
  {
    id: "fc-b3-3",
    block: "b3",
    front: "Clasifica los 6 mecanismos de transporte en sinterización en NO densificantes vs. DENSIFICANTES.",
    back: "NO densificantes (solo engrosan, sin contracción): difusión superficial, difusión volumétrica desde superficie, evaporación–condensación. DENSIFICANTES (acercan centros): difusión en borde de grano, difusión volumétrica desde borde de grano, flujo plástico/viscoso.",
    note: "El transporte desde el borde de grano acerca los centros de las partículas."
  },
  {
    id: "fc-b3-4",
    block: "b3",
    front: "¿Por qué la maduración de Ostwald y la separación poro–borde de grano perjudican la densificación?",
    back: "El engrosamiento (Ostwald) reduce la curvatura (fuerza motriz) y aumenta las distancias de difusión. Si el borde se separa del poro (crecimiento anormal), el poro queda atrapado dentro del grano sin el camino rápido del borde de grano.",
    note: "Se controla con dopantes que ejercen arrastre de soluto (solute drag)."
  },
  {
    id: "fc-b3-5",
    block: "b3",
    front: "¿Cuáles son los 3 requisitos y las 4 etapas de la sinterización en fase líquida, y en qué se diferencia de la vitrificación?",
    back: "Requisitos: líquido presente, buen mojado, solubilidad del sólido en el líquido. Etapas: fusión/redistribución → rearreglo → solución–precipitación → remoción final/Ostwald. En vitrificación hay >25% líquido y domina el flujo viscoso.",
    note: "Si el líquido se disuelve en el sólido ocurre hinchamiento (swelling)."
  },
  {
    id: "fc-b3-6",
    block: "b3",
    front: "¿Qué ventaja aportan las técnicas no convencionales SPS y Microondas (MWS)?",
    back: "Permiten densificar rápidamente a menor T y t manteniendo tamaño de grano fino/nano. SPS usa descargas bajo presión que limpian óxidos superficiales; MWS calienta volumétricamente ahorrando energía.",
    note: "Diap. 63–70 de Sinterización."
  },
  {
    id: "fc-b3-7",
    block: "b3",
    front: "Compara sección delgada (luz transmitida) vs. sección pulida (luz reflejada) en ceramografía.",
    back: "Sección delgada: espesor 0.015–0.030 mm (15–30 μm); permite polarización/birrefringencia, pero sufre superposición en grano fino. Sección pulida: luz reflejada hasta ~2000×; sin rayas, hoyos ni relieve no deseado.",
    note: "Incluye impregnación al vacío con resina y pulido final con sílice coloidal 0.05 μm."
  },
  {
    id: "fc-b3-8",
    block: "b3",
    front: "Ataque químico vs. Ataque térmico, y recubrimiento en SEM vs. preparación TEM.",
    back: "Químico: puede ser desigual según fase/orientación (Murakami para SiC/ZrN). Térmico (~100–200 °C bajo T_sint): forma surcos uniformes en casi todos los bordes. SEM: Au o C contra carga electrostática. TEM: adelgazamiento iónico (ion thinning) + C.",
    note: "En ZrO₂ translúcida una capa fina de Au elimina reflexiones subsuperficiales en DIC."
  },
  {
    id: "fc-b3-9",
    block: "b3",
    front: "Distingue entre pull-outs, poros taponados y el origen de poros en porcelana triaxial >1400 °C.",
    back: "Pull-outs: cavidades de bordes angulosos por pulido agresivo/breve (sobreestiman porosidad). Poros taponados: llenos de residuos (se limpian con ultrasonido). Porcelana >1400 °C: mullita primaria fina en arcilla, agujas secundarias en feldespato y anillo de sílice en cuarzo.",
    note: "Porosidad total fₚ = 1 − ρ_b / ρ_t."
  },
  {
    id: "fc-b3-10",
    block: "b3",
    front: "Escribe paso a paso el método de Mendelson para tamaño de grano medio D̄.",
    back: "1) Trazar ≥5 líneas aleatorias de longitud L₀; 2) contar intersecciones n con bordes; 3) N_L⁰ = n / (L₀ / M₀); 4) L̄ = 1 / N_L⁰; 5) D̄ = 1.570 · L̄.",
    note: "El factor 1.570 convierte intersección media 2D en diámetro medio 3D."
  },
  {
    id: "fc-b4-1",
    block: "b4",
    front: "¿En qué orden aproximado de temperatura aparecen C₂S, C₃S y fase líquida en el horno rotatorio?",
    back: "Carbonatos se disocian a 600–900 °C; C₂S (belita) aparece >800 °C; C₃S (alita) aparece >1250 °C; fase líquida >1260 °C; recristalización completa ~1450 °C.",
    note: "Al enfriar (1300–1240 °C) cristaliza la fase líquida."
  },
  {
    id: "fc-b4-2",
    block: "b4",
    front: "Compara las 4 fases del clinker en velocidad de resistencia, calor de hidratación y estabilidad frente a sulfatos.",
    back: "C₃S (Alita): rápida (<72 h), calor alto (110–120 cal/g), buena estabilidad. C₂S (Belita): lenta (>7 d), calor bajo (20–60 cal/g), muy buena. C₃A (Celita): instantánea, calor muy alto (185–207 cal/g), MALA estabilidad. C₄AF (Felita): lenta, calor bajo (40–70 cal/g), alta estabilidad.",
    note: "Orden de calor liberado: C₃A > C₃S > C₄AF > C₂S."
  },
  {
    id: "fc-b4-3",
    block: "b4",
    front: "¿Qué cambia en las ecuaciones de Bogue cuando %Fe₂O₃ / %Al₂O₃ < 0.64?",
    back: "Desaparece completamente el C₃A y se forma la solución sólida ss(C₄AF + C₂F) = 2.1(%Al₂O₃) + 1.702(%Fe₂O₃); además cambia la fórmula de C₃S (-4.479%Al₂O₃ y -2.859%Fe₂O₃).",
    note: "Si ≥ 0.64, C₃A = 2.65(%Al₂O₃) - 1.692(%Fe₂O₃) y C₄AF = 3.043(%Fe₂O₃)."
  },
  {
    id: "fc-b4-4",
    block: "b4",
    front: "¿Cuál es el rol funcional de la Tobermorita (C-S-H), la Portlandita (Ca(OH)₂) y la Etringita?",
    back: "Tobermorita (~70%): da la resistencia mecánica. Portlandita (15–20%): mantiene la reserva alcalina (pH 12–13) protegiendo al acero contra corrosión. Etringita (10–15%): cohesión inicial, pero tardía produce expansión y grietas.",
    note: "C₃S produce mucha más portlandita que C₂S."
  },
  {
    id: "fc-b4-5",
    block: "b4",
    front: "Explica el papel del yeso en el cemento Portland y la transición Etringita → Monosulfoaluminato.",
    back: "El yeso (5–7%) retarda el fraguado instantáneo del C₃A formando un recubrimiento protector de etringita. Cuando se consume el sulfato, el C₃A excedente convierte la etringita en monosulfoaluminato.",
    note: "En la curva calorimétrica, el fraguado inicial y final ocurren dentro del 3er período (aceleración)."
  },
  {
    id: "fc-b4-6",
    block: "b4",
    front: "Distingue los 5 tipos de cemento Portland ASTM (I a V).",
    back: "Tipo I: uso común. Tipo II: calor y resistencia a sulfatos moderados (C₃A ≤ 8%). Tipo III: alta resistencia inicial (mayor finura y C₃S). Tipo IV: bajo calor para obras masivas (alto C₂S ~52%). Tipo V: alta resistencia a sulfatos (C₃A < 5%).",
    note: "Tipo II y V controlan C₃A porque es la fase vulnerable a sulfatos."
  },
  {
    id: "fc-b4-7",
    block: "b4",
    front: "¿Cuáles son los límites críticos de CaO libre, MgO y álcalis totales en cemento y qué provoca excederlos?",
    back: "CaO_libre ≤ 2% (expansión/desintegración); MgO ≤ 6% (hidratación lenta → fractura tardía posfraguado); álcalis (%Na₂O + 0.658%K₂O) ≤ 0.6% (reacción álcali–sílice con agregados reactivos).",
    note: "Valores exactos de pp. 9–10 de Cemento.pdf."
  },
  {
    id: "fc-b4-8",
    block: "b4",
    front: "¿Qué caracteriza al Cemento API y al Cemento de Alta Alúmina?",
    back: "API (pozos petroleros): bajo C₃A, partícula gruesa, baja viscosidad con alta a/c, fraguado lento, resiste altas P y T. Alta Alúmina: refractario, alta resistencia temprana, debe mantenerse frío las primeras 24 h.",
    note: "Cemento blanco cumple Tipo I o III con bajo contenido de Fe y Mn."
  },
  {
    id: "fc-b4-9",
    block: "b4",
    front: "Diferencia entre Adiciones (escoria vs. puzolanas) y Aditivos en el cemento.",
    back: "Adiciones reemplazan parte del clinker: escoria de alto horno tiene hidraulicidad latente (criterio ≤ 1), mientras humo de sílice, cenizas volantes y nanosílice tienen actividad puzolánica + efecto filler. Aditivos van en bajos % para modificar hidratación/reología.",
    note: "Acelerantes típicos: CaCl₂ (2–4%); retardantes: azúcares/lignosulfonatos (0.1–1.5%)."
  },
  {
    id: "fc-b4-10",
    block: "b4",
    front: "¿Por qué la escoria de alto horno se enfría rápido (granulada o peletizada) y cuál es su criterio químico mostrado en clase?",
    back: "Para obtener estructura vítrea reactiva (hidraulicidad latente) en lugar de cristalina inerte. Criterio mostrado: (%CaO + %MgO + %Al₂O₃) / %SiO₂ ≤ 1.",
    note: "Granulada = chorro de agua; peletizada = agua + aire."
  }
);

window.STUDY_DATA.questions.push(
  {
    id: "q-b3-1",
    block: "b3",
    question: "Durante el secado de un cuerpo cerámico conformado por vía húmeda o plástica, ¿cuándo cesa la contracción de secado y de qué depende la velocidad inicial de secado?",
    options: [
      "Cesa cuando toda el agua de los poros ha desaparecido; la velocidad inicial depende solo de la humedad interna",
      "Cesa cuando las partículas sólidas hacen contacto entre sí; la velocidad inicial depende de la humedad relativa y la temperatura del medio",
      "Cesa al alcanzar 573 °C; la velocidad inicial depende del dopaje aliovalente",
      "Cesa antes de empezar a evaporar agua superficial; depende exclusivamente del tamaño de poro cerrado"
    ],
    correctIndex: 1,
    explanation: "La contracción ocurre mientras películas de agua separan las partículas y cesa cuando estas entran en contacto. La velocidad inicial de secado está controlada externamente por la humedad relativa y la temperatura del medio."
  },
  {
    id: "q-b3-2",
    block: "b3",
    question: "De acuerdo con la ecuación de Kelvin–Thompson en la zona de formación del cuello entre dos partículas:",
    options: [
      "La concentración de vacancias es menor en el cuello cóncavo que en la partícula convexa, por lo que las vacancias fluyen hacia el cuello",
      "La concentración de vacancias es mayor en el cuello cóncavo que en la superficie convexa, por lo que las vacancias fluyen desde el cuello hacia la superficie/borde y los átomos hacia el cuello",
      "La presión de vapor es mayor en el cuello cóncavo que en la superficie convexa",
      "No existe gradiente de potencial químico entre el cuello y el resto de la partícula"
    ],
    correctIndex: 1,
    explanation: "La curvatura cóncava del cuello eleva la concentración de vacancias respecto a la superficie convexa; así, las vacancias migran desde el cuello hacia la superficie o el borde de grano, mientras los átomos fluyen hacia el cuello."
  },
  {
    id: "q-b3-3",
    block: "b3",
    question: "¿Cuál conjunto agrupa ÚNICAMENTE mecanismos de transporte de masa DENSIFICANTES (capaces de producir contracción real del compacto)?",
    options: [
      "Difusión superficial, evaporación–condensación y difusión volumétrica desde la superficie",
      "Difusión en borde de grano, difusión volumétrica desde el borde de grano y flujo plástico/viscoso",
      "Evaporación–condensación, difusión superficial y flujo viscoso",
      "Difusión en volumen desde la superficie, difusión en borde de grano y rotación de enlaces Si–O"
    ],
    correctIndex: 1,
    explanation: "Solo los mecanismos que extraen materia del borde de grano (difusión en borde de grano, volumétrica desde el borde de grano) o deforman el sólido (flujo plástico/viscoso) acercan los centros de las partículas y producen contracción."
  },
  {
    id: "q-b3-4",
    block: "b3",
    question: "Si en la etapa final de sinterización el borde de grano migra mucho más rápido que los poros y se separa de ellos (crecimiento anormal), ¿qué consecuencia ocurre?",
    options: [
      "Los poros se eliminan instantáneamente por evaporación–condensación",
      "Los poros quedan atrapados en el interior de los granos grandes, perdiendo el camino rápido del borde de grano y volviendo extremadamente lenta su eliminación",
      "Se incrementa la fuerza motriz por curvatura y se alcanza 100 % de densidad teórica",
      "Ocurre vitrificación instantánea a baja temperatura"
    ],
    correctIndex: 1,
    explanation: "Cuando ocurre separación poro–borde de grano, los poros aislados dentro del grano pierden la difusión por borde de grano y quedan como porosidad residual muy difícil de cerrar. El solute drag ayuda a evitarlo."
  },
  {
    id: "q-b3-5",
    block: "b3",
    question: "En la sinterización con fase líquida, ¿cuál de los siguientes es un requisito indispensable para lograr densificación sin hinchamiento?",
    options: [
      "Que el líquido tenga un ángulo de contacto alto (>120°) para no mojar el sólido",
      "Que el líquido sea soluble en el sólido, pero el sólido insoluble en el líquido",
      "Presencia de líquido a T_sint, buen mojado del sólido (bajo ángulo dihedral) y solubilidad apreciable del sólido en el líquido",
      "Que la fracción de líquido supere siempre el 80 % para evitar rearreglo"
    ],
    correctIndex: 2,
    explanation: "Se requieren líquido presente, buen mojado y solubilidad del sólido en el líquido (para la etapa de solución–precipitación). Si el líquido se disuelve en el sólido ocurre hinchamiento (swelling)."
  },
  {
    id: "q-b3-6",
    block: "b3",
    question: "¿Qué diferencia fundamental distingue al Spark Plasma Sintering (SPS) frente a la sinterización convencional en horno?",
    options: [
      "Emplea secciones delgadas de 15–30 μm para observar la muestra in situ",
      "Aplica presión uniaxial y descargas eléctricas entre partículas que limpian capas de óxido superficial y densifican en tiempos muy cortos manteniendo grano fino/nano",
      "Necesita obligatoriamente más de 25 % de fase líquida vítrea",
      "Opera únicamente a presión atmosférica sin contacto eléctrico ni carga"
    ],
    correctIndex: 1,
    explanation: "El SPS combina presión uniaxial y corriente/descargas pulsadas entre partículas, limpiando capas de óxido en juntas y acelerando la densificación con mínimo crecimiento de grano."
  },
  {
    id: "q-b3-7",
    block: "b3",
    question: "En ceramografía, si deseas observar birrefringencia con luz transmitida polarizada para distinguir cristales de fase vítrea, debes preparar una:",
    options: [
      "Superficie de fractura recubierta con oro para SEM",
      "Sección delgada de 0.015–0.030 mm (15–30 μm)",
      "Sección pulida gruesa de 2 mm atacada térmicamente a 1400 °C",
      "Muestra adelgazada por ion thinning de 20 nm para HREM"
    ],
    correctIndex: 1,
    explanation: "La microscopía óptica de luz transmitida (y polarizada) requiere secciones delgadas de 0.015 a 0.030 mm (15–30 μm)."
  },
  {
    id: "q-b3-8",
    block: "b3",
    question: "¿Por qué suele preferirse el ataque térmico frente al ataque químico para medir tamaño de grano en alúmina pulida, y qué ventaja tiene recubrir con Au en SEM?",
    options: [
      "El ataque térmico es frío y no forma surcos; el Au impide la difusión por borde de grano",
      "El ataque térmico (~100–200 °C bajo T_sint) revela de forma uniforme casi todos los bordes mediante surcos térmicos, evitando el ataque desigual por orientación del químico; el Au en SEM evita la carga electrostática del cerámico aislante",
      "El ataque químico solo sirve para polímeros; el Au sirve para disolver sílice coloidal",
      "El ataque térmico sustituye al corte con diamante; el Au aumenta la porosidad aparente"
    ],
    correctIndex: 1,
    explanation: "El ataque químico puede atacar distinto según fase u orientación cristalina, mientras el térmico forma surcos uniformes en los límites de grano. En SEM, los cerámicos aislantes se cargan electrostáticamente si no se recubren con Au o C."
  },
  {
    id: "q-b3-9",
    block: "b3",
    question: "En el análisis microestructural de un compacto con densidad aparente ρ_b = 3.60 g/cm³ y densidad verdadera ρ_t = 4.00 g/cm³, y una micrografía con cavidades de bordes muy angulosos tras un pulido breve de 3 μm, es correcto concluir que:",
    options: [
      "La porosidad total es 10 % y las cavidades angulosas corresponden probablemente a pull-outs (arrancamiento de granos) que sobreestiman la porosidad óptica",
      "La porosidad total es 90 % y las cavidades angulosas son poros de gas atrapado",
      "La porosidad total es 10 % y no hace falta ultrasonido porque los poros nunca se taponan",
      "La porosidad total es 40 % y se corrige multiplicando por 1.570"
    ],
    correctIndex: 0,
    explanation: "fₚ = 1 − (3.60 / 4.00) = 0.10 (10 %). Las cavidades de bordes angulosos tras pulido breve/agresivo son artefactos tipo pull-out."
  },
  {
    id: "q-b3-10",
    block: "b3",
    question: "Aplicando el método de Mendelson sobre una micrografía a magnificación M₀ = 400× se trazan 5 líneas con longitud total L₀ = 200 mm y se cuentan n = 50 intersecciones. ¿Cuál es el tamaño de grano medio D̄?",
    options: [
      "6.28 μm",
      "10.0 μm",
      "15.7 μm",
      "31.4 μm"
    ],
    correctIndex: 2,
    explanation: "Longitud real L₀/M₀ = 200 mm / 400 = 0.50 mm = 500 μm. N_L⁰ = 50 / 500 μm = 0.10 μm⁻¹ → L̄ = 10 μm → D̄ = 1.570 × 10 μm = 15.7 μm."
  },
  {
    id: "q-b4-1",
    block: "b4",
    question: "En la secuencia térmica del horno rotatorio para clinker de cemento Portland, ¿en qué orden aproximado se forman la belita (C₂S), la alita (C₃S) y la fase líquida?",
    options: [
      "Primero C₃S (>800 °C), luego C₂S (>1250 °C) y finalmente fase líquida (~1450 °C)",
      "Primero C₂S (>800 °C), luego C₃S (>1250 °C) y luego fase líquida (>1260 °C)",
      "Primero fase líquida (>600 °C), luego C₃S (>800 °C) y al enfriar C₂S",
      "C₂S y C₃S se forman simultáneamente a 400 °C durante la deshidroxilación"
    ],
    correctIndex: 1,
    explanation: "Tras disociar carbonatos (600–900 °C), aparece C₂S (>800 °C), después C₃S (>1250 °C) y fase líquida (>1260 °C), recristalizando alrededor de 1450 °C."
  },
  {
    id: "q-b4-2",
    block: "b4",
    question: "¿Qué ocurre en las ecuaciones de Bogue cuando un análisis de clinker arroja una relación %Fe₂O₃ / %Al₂O₃ = 0.50 (< 0.64)?",
    options: [
      "Se multiplica el C₃A por 2.65 y desaparece el C₄AF",
      "Desaparece la fase C₃A y se forma la solución sólida ss(C₄AF + C₂F), cambiando además los coeficientes de C₃S",
      "Aumenta el C₃A al máximo generando un cemento Tipo III",
      "No se puede formar C₂S ni C₃S"
    ],
    correctIndex: 1,
    explanation: "Por debajo de %Fe₂O₃ / %Al₂O₃ = 0.64 desaparece el C₃A y todo el aluminio/hierro queda en la solución sólida ss(C₄AF + C₂F), usando la ecuación modificada de Bogue."
  },
  {
    id: "q-b4-3",
    block: "b4",
    question: "¿Cuál orden representa correctamente el calor de hidratación liberado por las fases puras del clinker (de mayor a menor)?",
    options: [
      "C₂S > C₄AF > C₃S > C₃A",
      "C₃S > C₂S > C₃A > C₄AF",
      "C₃A > C₃S > C₄AF > C₂S",
      "C₄AF > C₃A > C₂S > C₃S"
    ],
    correctIndex: 2,
    explanation: "C₃A (185–207 cal/g) > C₃S (110–120 cal/g) > C₄AF (40–70 cal/g) > C₂S (20–60 cal/g)."
  },
  {
    id: "q-b4-4",
    block: "b4",
    question: "Sobre los productos de hidratación del cemento Portland, ¿qué función cumple específicamente la portlandita Ca(OH)₂?",
    options: [
      "Aportar el 70 % de la resistencia mecánica en reemplazo de la tobermorita",
      "Retardar la hidratación instantánea del C₃A",
      "Mantener una reserva alcalina (pH 12–13) que protege el acero de refuerzo frente a la corrosión electroquímica",
      "Precipitar BaSO₄ para evitar ataque por sulfatos"
    ],
    correctIndex: 2,
    explanation: "La tobermorita (C-S-H, ~70%) aporta resistencia mecánica; la portlandita (15–20%) mantiene la reserva alcalina (pH 12–13) que pasiva y protege al acero."
  },
  {
    id: "q-b4-5",
    block: "b4",
    question: "¿Cómo actúa exactamente el yeso (CaSO₄·2H₂O) añadido durante la molienda del clinker?",
    options: [
      "Acelera el C₃S para lograr fraguado instantáneo en menos de 1 minuto",
      "Retarda el fraguado instantáneo del C₃A formando inicialmente una capa protectora de etringita; al agotarse el sulfato, el C₃A remanente convierte la etringita en monosulfoaluminato",
      "Reacciona con el MgO libre evitando su hidratación tardía",
      "Neutraliza la portlandita bajando el pH a 5 para aumentar la resistencia"
    ],
    correctIndex: 1,
    explanation: "El yeso regula el fraguado del C₃A mediante la formación de una barrera de etringita que posteriormente pasa a monosulfoaluminato al consumirse el sulfato."
  },
  {
    id: "q-b4-6",
    block: "b4",
    question: "Para construir una presa de concreto masivo (donde se requiere mínimo calor de hidratación) y una estructura expuesta a suelos altamente sulfatados, se deben elegir respectivamente los cementos Portland ASTM:",
    options: [
      "Tipo III y Tipo I",
      "Tipo IV (alto C₂S, bajo calor) y Tipo V (C₃A < 5 %)",
      "Tipo V y Tipo III",
      "Tipo I y Tipo IV"
    ],
    correctIndex: 1,
    explanation: "El Tipo IV minimiza el calor de hidratación (alto C₂S ~52%, bajo C₃S y C₃A), ideal para masas grandes; el Tipo V limita C₃A < 5% para alta resistencia a sulfatos."
  },
  {
    id: "q-b4-7",
    block: "b4",
    question: "Un lote de clinker tiene 3.2 % de CaO libre y 7.5 % de MgO. ¿Qué problemas de durabilidad se esperan según los límites normativos de clase?",
    options: [
      "Ninguno, porque los límites son 5 % para CaO libre y 10 % para MgO",
      "Exceso de CaO libre (>2 %) provoca expansión y desintegración; exceso de MgO (>6 %) causa expansión tardía posfraguado y fractura por su hidratación lenta",
      "Únicamente reacción álcali–sílice inmediata",
      "Solo un cambio de color hacia blanco"
    ],
    correctIndex: 1,
    explanation: "Los límites son CaO libre ≤ 2 % (su exceso produce expansión/desintegración) y MgO ≤ 6 % (su hidratación lenta causa expansión tardía posfraguado)."
  },
  {
    id: "q-b4-8",
    block: "b4",
    question: "Calcula los álcalis totales equivalentes para un cemento con 0.30 % de Na₂O y 0.60 % de K₂O, e indica si cumple el límite máximo (0.6 %):",
    options: [
      "0.90 % → No cumple (riesgo de reacción álcali–sílice)",
      "0.695 % → No cumple el límite de 0.6 % (riesgo de reacción álcali–sílice)",
      "0.55 % → Cumple el límite",
      "0.30 % → Cumple porque el K₂O no aporta alcalinidad"
    ],
    correctIndex: 1,
    explanation: "% Álcalis = %Na₂O + 0.658(%K₂O) = 0.30 + 0.658(0.60) = 0.30 + 0.3948 = 0.695 % > 0.6 %, por lo que excede el límite."
  },
  {
    id: "q-b4-9",
    block: "b4",
    question: "¿Qué diferencia fundamental distingue una adición (como humo de sílice o escoria de alto horno) de un aditivo (como CaCl₂ o lignosulfonato)?",
    options: [
      "Las adiciones sustituyen parte del clinker aportando actividad puzolánica o hidraulicidad latente; los aditivos se dosifican en bajos porcentajes para modificar cinética de fraguado o reología",
      "Los aditivos sustituyen el 50 % del clinker y las adiciones son siempre polímeros orgánicos",
      "El humo de sílice actúa como retardante azucarado y el CaCl₂ tiene hidraulicidad latente",
      "No existe diferencia; ambos términos son sinónimos en ASTM"
    ],
    correctIndex: 0,
    explanation: "Las adiciones (escorias = hidraulicidad latente; humo de sílice/cenizas volantes = puzolanicidad/filler) reemplazan masa de clinker; los aditivos modifican hidratación o colocación en pequeños %."
  },
  {
    id: "q-b4-10",
    block: "b4",
    question: "Sobre los cementos especiales, ¿cuál cuidado crítico requiere el Cemento de Alta Alúmina y qué característica define al Cemento API para pozos petroleros?",
    options: [
      "El de Alta Alúmina debe mantenerse frío las primeras 24 h (evita pérdida de resistencia en 6 meses); el API tiene bajo C₃A, partícula gruesa, baja viscosidad y fraguado lento para altas P y T",
      "El de Alta Alúmina debe curarse a 300 °C en las primeras 24 h; el API tiene muy alto C₃A para fraguar instantáneamente",
      "Ambos son idénticos al cemento blanco con alto Fe y Mn",
      "El API tiene partícula ultrafina y fraguado rápido en 5 minutos"
    ],
    correctIndex: 0,
    explanation: "Según la diap. de cementos especiales (p. 18), el cemento de alta alúmina debe mantenerse frío las primeras 24 h, y el cemento API usa bajo C₃A, grano grueso y fraguado lento para resistir altas P y T en pozos."
  }
);

window.STUDY_DATA.traps.push(
  {
    id: "tr-b3-1",
    block: "b3",
    title: "Flujo de vacancias vs. flujo de átomos en Kelvin–Thompson",
    myth: "«Como los átomos van hacia el cuello, las vacancias también se acumulan y fluyen hacia el cuello.»",
    truth: "FALSO. La concentración de vacancias es ALTA en la superficie cóncava del cuello y BAJA en la convexa. Las vacancias fluyen DESDE el cuello hacia la partícula/borde, y los átomos van en dirección contraria (hacia el cuello)."
  },
  {
    id: "tr-b3-2",
    block: "b3",
    title: "Difusión en volumen: no siempre densifica",
    myth: "«Toda difusión en volumen densifica el compacto cerámico.»",
    truth: "FALSO. La difusión volumétrica desde la SUPERFICIE hacia el cuello es NO densificante (solo engrosa). Solo la difusión volumétrica desde el BORDE DE GRANO (o en el borde de grano) acerca centros y densifica."
  },
  {
    id: "tr-b3-3",
    block: "b3",
    title: "Contracción en secado y humedad interna",
    myth: "«La velocidad inicial de secado depende de cuánta agua tenga la pieza por dentro.»",
    truth: "FALSO. La velocidad inicial de secado es independiente de la humedad interna y depende de la humedad relativa y T del medio. Además, la contracción cesa cuando las partículas sólidas hacen contacto."
  },
  {
    id: "tr-b3-4",
    block: "b3",
    title: "Solubilidad en fase líquida y swelling",
    myth: "«Para sinterizar bien en fase líquida, el líquido debe disolverse dentro de los granos sólidos.»",
    truth: "FALSO. Debe ser al revés: el SÓLIDO debe ser soluble en el LÍQUIDO (solución–precipitación). La solubilidad inversa (líquido dentro del sólido) genera hinchamiento (swelling)."
  },
  {
    id: "tr-b3-5",
    block: "b3",
    title: "Ataque químico vs. Ataque térmico",
    myth: "«El ataque químico revela todos los bordes de grano por igual sin depender de la orientación.»",
    truth: "FALSO. El ataque químico suele ser desigual según fase y orientación cristalográfica. El ataque térmico (~100–200 °C bajo T_sint) forma surcos uniformes revelando casi todos los límites de grano."
  },
  {
    id: "tr-b3-6",
    block: "b3",
    title: "Poros reales vs. Pull-outs y Poros taponados",
    myth: "«El análisis de imagen óptica siempre coincide con la porosidad medida por Arquímedes.»",
    truth: "FALSO. Un pulido breve/agresivo genera pull-outs (bordes angulosos) que inflan la porosidad óptica; sin baño ultrasónico los residuos taponan poros subestimándola; y en ZrO₂ translúcida las reflexiones subsuperficiales distorsionan los poros."
  },
  {
    id: "tr-b3-7",
    block: "b3",
    title: "Olvidar la magnificación M₀ o el factor 1.570 en Mendelson",
    myth: "«En Mendelson basta dividir L₀ entre el número de intersecciones n.»",
    truth: "FALSO. Primero hay que llevar L₀ a longitud real dividiendo por la magnificación (L₀ / M₀), luego L̄ = (L₀ / M₀) / n, y finalmente multiplicar por el factor estereológico 1.570 para obtener el diámetro medio 3D D̄."
  },
  {
    id: "tr-b4-1",
    block: "b4",
    title: "El umbral 0.64 de Bogue hace desaparecer el C₃A",
    myth: "«Si %Fe₂O₃ / %Al₂O₃ < 0.64 solo cambia C₄AF, pero C₃A sigue calculándose igual.»",
    truth: "FALSO. Si %Fe₂O₃ / %Al₂O₃ < 0.64 desaparece el C₃A por completo, aparece la solución sólida ss(C₄AF + C₂F) y cambian los coeficientes de la fórmula de C₃S."
  },
  {
    id: "tr-b4-2",
    block: "b4",
    title: "¿Qué hace realmente el yeso en el cemento?",
    myth: "«El yeso se añade para acelerar el fraguado y dar la resistencia final.»",
    truth: "FALSO. El yeso retarda el fraguado instantáneo del C₃A formando etringita protectora (que luego pasa a monosulfoaluminato). La resistencia final la da principalmente la tobermorita (C-S-H)."
  },
  {
    id: "tr-b4-3",
    block: "b4",
    title: "Portlandita: no es basura inútil, protege el acero",
    myth: "«La portlandita Ca(OH)₂ no sirve para nada en el hormigón.»",
    truth: "FALSO. Aunque la tobermorita da la resistencia mecánica, la portlandita mantiene la reserva alcalina (pH 12–13) indispensable para evitar la corrosión electroquímica del acero de refuerzo."
  },
  {
    id: "tr-b4-4",
    block: "b4",
    title: "C₃S vs. C₂S en edad de resistencia y liberación de Ca(OH)₂",
    myth: "«El C₂S da resistencia antes de 72 h y libera más portlandita que el C₃S.»",
    truth: "FALSO, es al revés. El C₃S aporta resistencia rápida (<72 h), alto calor (110–120 cal/g) y libera 3 veces más Ca(OH)₂ (por 2 moles) que el C₂S, el cual actúa después de 7 días con calor bajo (20–60 cal/g)."
  },
  {
    id: "tr-b4-5",
    block: "b4",
    title: "Límites de CaO libre (2 %), MgO (6 %) y Álcalis (0.6 %)",
    myth: "«Los álcalis totales se calculan sumando directamente %Na₂O + %K₂O.»",
    truth: "FALSO. La fórmula correcta pondera el potasio por relación de pesos moleculares: %Álcalis = %Na₂O + 0.658(%K₂O), y su límite máximo es 0.6 %."
  },
  {
    id: "tr-b4-6",
    block: "b4",
    title: "Cemento Tipo II vs. Tipo IV vs. Tipo V",
    myth: "«El cemento de bajo calor para presas (Tipo IV) es el que tiene menor C₃A (<5 %).»",
    truth: "FALSO. El especialista en alta resistencia a sulfatos es el Tipo V (C₃A < 5 %); el Tipo II tolera sulfatos moderados (C₃A ≤ 8 %). El Tipo IV maximiza el C₂S (~52 %) para minimizar el calor de hidratación."
  },
  {
    id: "tr-b4-7",
    block: "b4",
    title: "Escoria de alto horno vs. Humo de sílice",
    myth: "«La escoria de alto horno y el humo de sílice son aditivos químicos líquidos.»",
    truth: "FALSO. Ambos son ADICIONES minerales que sustituyen parte del clinker: la escoria aporta hidraulicidad latente y el humo de sílice aporta altísima reactividad puzolánica y efecto filler."
  }
);

window.STUDY_DATA.formulas.push(
  {
    id: "f-b3-1",
    block: "b3",
    title: "Contracción en secado",
    eq: "%C = [(L_húmedo − L_seco) / L_húmedo] × 100%",
    notes: "Cesa cuando las partículas hacen contacto y solo queda agua en los vacíos."
  },
  {
    id: "f-b3-2",
    block: "b3",
    title: "Kelvin–Thompson (concentración de vacancias) y Fuerza motriz",
    eq: "ln(C / C_v) = −(γ · Vₘ / RT) · (1/r₁ + 1/r₂)   |   Eₛ = 3γ_sv·Vₘ / a",
    notes: "Cuello cóncavo (radios negativos en un eje) → mayor C de vacancias → flujo de vacancias fuera del cuello."
  },
  {
    id: "f-b3-3",
    block: "b3",
    title: "Porosidad total por densidades",
    eq: "fₚ = (ρ_t − ρ_b) / ρ_t = 1 − (ρ_b / ρ_t)",
    notes: "ρ_b: densidad aparente/volumen · ρ_t: densidad verdadera teórica del sólido."
  },
  {
    id: "f-b3-4",
    block: "b3",
    title: "Método de Mendelson (Tamaño de grano)",
    eq: "N_L⁰ = n / (L₀ / M₀)   |   L̄ = 1 / N_L⁰   |   D̄ = 1.570 · L̄",
    notes: "Usar ≥ 5 líneas aleatorias; L₀ en mm o μm y M₀ es la magnificación."
  },
  {
    id: "f-b4-1",
    block: "b4",
    title: "Ecuaciones de Bogue (si %Fe₂O₃ / %Al₂O₃ ≥ 0.64)",
    eq: "C₃S = 4.071(CaO) − 7.6(SiO₂) − 6.718(Al₂O₃) − 1.43(Fe₂O₃) − 2.852(SO₃)  |  C₃S_neto = C₃S − 4.07(CaO_libre)\nC₂S = 2.867(SiO₂) − 0.7544(C₃S)  |  C₃A = 2.65(Al₂O₃) − 1.692(Fe₂O₃)  |  C₄AF = 3.043(Fe₂O₃)",
    notes: "Si %Fe₂O₃ / %Al₂O₃ < 0.64 → C₃A = 0, ss(C₄AF+C₂F) = 2.1(Al₂O₃) + 1.702(Fe₂O₃) y C₃S cambia coeficientes a −4.479(Al₂O₃) y −2.859(Fe₂O₃)."
  },
  {
    id: "f-b4-2",
    block: "b4",
    title: "Límite de álcalis totales y criterio de escoria",
    eq: "%Álcalis = %Na₂O + 0.658(%K₂O) ≤ 0.6 %   |   (%CaO + %MgO + %Al₂O₃) / %SiO₂ ≤ 1",
    notes: "Exceso de álcalis genera reacción álcali–sílice; además CaO_libre ≤ 2 % y MgO ≤ 6 %."
  }
);
