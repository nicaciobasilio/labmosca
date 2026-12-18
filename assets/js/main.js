/* =========================================================
   LABMOSCA - DADOS E INTERATIVIDADE DA PÁGINA DE PESQUISA
   Nota: CPFs dos membros foram omitidos para publicação (LGPD).
   ========================================================= */

(function () {
    "use strict";

    const MOBILE_BREAKPOINT = 768;
    const DEFAULT_PROJ_PER_PAGE = 2;
    const DEFAULT_PLAN_PER_PAGE = 3;
    const PROJ_PAGE_SIZE_OPTIONS = [1, 2, 4, "todos"];
    const PLAN_PAGE_SIZE_OPTIONS = [1, 3, 6, "todos"];
    const PHOTO_FOLDERS = [
        "assets/images/Equipe/pessoas/Graduandos",
        "assets/images/Equipe/pessoas/Pos-graduandos"
    ];

    const isMobileViewport = () => window.innerWidth <= MOBILE_BREAKPOINT;

    const normalizeStudentFileName = (name) => {
        if (!name) return "";
        const firstName = String(name).trim().split(/\s+/)[0];
        return firstName
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/[^a-zA-Z]/g, "");
    };

    const getStudentPhotos = (name) => {
        const fileName = normalizeStudentFileName(name);
        if (!fileName) return [];
        return PHOTO_FOLDERS.map((folder) => `${folder}/${fileName}.png`);
    };

    const getInitials = (name) => {
        const parts = String(name || "")
            .trim()
            .split(/\s+/)
            .filter(Boolean);
        if (!parts.length) return "IC";
        if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
        return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
    };

    const PROJETOS_PESQUISA = [
        {
            codigo: "PVA25032-2026",
            tituloHtml:
                "Morfometria e caracterização cromossômica de moscas-das-frutas, seus parasitoides e entomofauna associada a frutos do Rio Grande do Norte, Brasil",
            tituloTexto:
                "Morfometria e caracterização cromossômica de moscas-das-frutas, seus parasitoides e entomofauna associada a frutos do Rio Grande do Norte, Brasil",
            tipo: "INTERNO",
            subtipo: "Projeto Novo",
            natureza: "Projeto de Pesquisa",
            tipoPesquisa: "Pesquisa Básica",
            situacaoSigaa: "EM EXECUÇÃO",
            statusVisual: "exec",
            statusLabel: "Em execução",
            categoriaPeriodo: "recente",
            periodo: "01/09/2026 a 31/08/2027",
            edital: "Edital nº 04/2026 – Iniciação Científica",
            cota: "2026–2027 (PIBIC)",
            processo: "23077.076001/2026-84",
            unidade: "CB – Departamento de Biologia Celular e Genética (DBG)",
            centro: "Centro de Biociências (CB)",
            email: "laboratoriodemoscasdasfrutas@gmail.com",
            area: "Ciências Biológicas / Zoologia / Taxonomia dos Grupos Recentes",
            grupo: "Estudo da Biologia, Ecologia e Genética das Moscas-das-Frutas (GCA012-00)",
            linha: "Biologia populacional e genética de moscas-das-frutas",
            palavrasChave: [
                "Tephritidae",
                "Citogenética de Insetos",
                "Morfometria Geométrica",
                "Taxonomia Integrativa",
                "Parasitoides"
            ],
            resumoHtml:
                "A biodiversidade entomológica no ecótono Caatinga–Mata Atlântica do Rio Grande do Norte apresenta lacunas significativas quanto à integração de dados morfológicos e genéticos. Este projeto propõe uma abordagem de taxonomia integrativa para caracterizar moscas-das-frutas (Diptera: Tephritidae), seus parasitoides (Hymenoptera: Braconidae, Figitidae e Diapriidae) e a entomofauna associada (como Stratiomyidae e Lonchaeidae) no estado, combinando coleta ativa de frutos e armadilhas McPhail com morfometria linear/geométrica alar e caracterização citogenética (Giemsa, bandeamento C, Ag-RONs e FISH para rDNA 18S e 5S).",
            justificativaHtml:
                "<p>No Nordeste brasileiro, inventários que integrem morfologia e genética são essenciais para reduzir déficits lineanos e wallaceanos em áreas de transição Caatinga–Mata Atlântica. Como o Rio Grande do Norte se destaca na exportação de frutas, compreender complexos de espécies crípticas, plasticidade fenotípica induzida por hospedeiros e inimigos naturais fornece base tanto para estudos evolutivos quanto para o manejo fitossanitário e a conservação da biodiversidade potiguar.</p>",
            objetivoGeralHtml:
                "Caracterizar a diversidade morfológica e cromossômica de moscas-das-frutas (Tephritidae), seus parasitoides e a entomofauna associada no estado do Rio Grande do Norte, utilizando Tephritidae como grupo modelo para aprimorar a diagnose taxonômica, compreender padrões de variação populacional e inferir processos evolutivos em áreas de transição ecológica.",
            objetivosEspecificosHtml: [
                "Realizar levantamento faunístico de Tephritidae e parasitoides associados (Hymenoptera: Braconidae, Figitidae e Diapriidae) em fitofisionomias de Caatinga, Mata Atlântica e agrossistemas do RN.",
                "Quantificar o dimorfismo sexual e a variação morfológica populacional por meio de morfometria linear e geométrica alar.",
                "Determinar o número diploide, a fórmula cariotípica e os padrões de heterocromatina constitutiva (bandeamento C) das espécies coletadas.",
                "Mapear fisicamente sequências de DNA repetitivo (rDNA 18S e 5S) em cromossomos mitóticos via Hibridização <i>in situ</i> Fluorescente (FISH).",
                "Correlacionar dados morfométricos e citogenéticos para diagnosticar potenciais espécies crípticas e linhagens evolutivas distintas."
            ],
            metodoHtml: [
                "<strong>Área e amostragem:</strong> Coleta ativa de frutos hospedeiros (acondicionados sobre vermiculita em bandejas com voil) e armadilhas McPhail com proteína hidrolisada de milho a 5% na Caatinga, Mata Atlântica, ecótonos e ZPAs urbanas (ex.: Parque das Dunas, Natal).",
                "<strong>Processamento e identificação:</strong> Triagem semanal da vermiculita, emergência dos adultos e autoclavagem do substrato (1 atm / 120 °C por 20 min). Identificação com chaves dicotômicas neotropicais e montagem de lâminas permanentes do acúleo para confirmação de fêmeas de <i>Anastrepha</i> (Motic Images Plus 2.0).",
                "<strong>Morfometria:</strong> Morfometria linear com 7 variáveis (LC, LF, CT e comprimento/largura alar bilateral) no ImageJ v. 1.54 e morfometria geométrica com 18 marcos anatômicos alares digitalizados no tpsDig2 v. 2.31, analisados por GPA, PCA, CVA e Procrustes ANOVA no MorphoJ v. 1.08.02.",
                "<strong>Citogenética e análises:</strong> Preparações mitóticas (gânglios cerebrais de L3 ou gônadas jovens), coloração Giemsa 5%, bandeamento C (Sumner), Ag-RONs (Howell &amp; Black) e FISH de rDNA 18S e 5S (Pinkel et al.). Estatísticas em Python e R (α = 0,05) e cariogramas/idiogramas em Adobe Photoshop."
            ],
            equipe: [
                { nome: "João Maria Gomes Alencar de Souza", categoria: "Docente", funcao: "Coordenador(a)", ch: "4h" },
                { nome: "João Victor Nicacio Basílio", categoria: "Discente", funcao: "Colaborador(a)", ch: "20h" }
            ],
            planos: [
                {
                    tituloHtml:
                        "Morfometria geométrica e caracterização citogenética de <i>Ptecticus testaceus</i> (Fabricius, 1805) (Diptera: Stratiomyidae) em remanescentes de Mata Atlântica e Caatinga.",
                    alunos: ["Gabrielly Alves do Nascimento"],
                    bolsa: "VOLUNTÁRIO (IC)",
                    situacao: "EM ANDAMENTO"
                },
                {
                    tituloHtml:
                        "Modelagem de nicho ecológico de <i>Anastrepha grandis</i> (Macquart, 1846) (Diptera: Tephritidae) e suas plantas hospedeiras: predição de adequabilidadeespacial e suporte a Áreas Livres de Pragas.",
                    alunos: ["Maria Vitória Teixeira Pereira"],
                    bolsa: "VOLUNTÁRIO (IC)",
                    situacao: "EM ANDAMENTO"
                },
                {
                    tituloHtml:
                        "Morfometria geométrica e linear temporal em <i>Ceratitis capitata</i> (Diptera: Tephritidae): avaliando flutuações fenotípicas ao longo de três anos consecutivos(2001-2003).",
                    alunos: ["Andryeli Jeniffer dos Santos Oliveira"],
                    bolsa: "VOLUNTÁRIO (IC)",
                    situacao: "EM ANDAMENTO"
                }
            ],
            referencias: [
                "ADAMS, D. C.; ROHLF, F. J.; SLICE, D. E. Geometric morphometrics: ten years of progress following the 'revolution'. Italian Journal of Zoology, v. 71, n. 1, p. 5–16, 2004.",
                "ALUJA, M.; MANGAN, R. L. Fruit fly (Diptera: Tephritidae) research in Latin America: myths, realities, and opportunities. Annual Review of Entomology, v. 53, p. 311–335, 2008.",
                "ARAÚJO, E. L.; FERNANDES, E. C. Moscas-das-frutas, suas plantas hospedeiras e parasitoides no estado do Rio Grande do Norte. In: ZUCCHI, R. A. et al. (Eds.). Moscas-das-frutas no Brasil: conhecimento básico e aplicado. FEALQ, 2023. v. 2, p. 289–298.",
                "BASÍLIO, J. V. N. Moscas-das-Frutas (Diptera: Tephritidae) no Rio Grande do Norte, Brasil: Diversidade, Aspectos Ecológicos e Morfometria. Dissertação (Mestrado) – UFRN, Natal, 2026.",
                "CANEJO, R. P. R. et al. Host effect on morphology of the fruit fly Anastrepha zenildae (Diptera: Tephritidae) from the Semi-Arid region of Rio Grande do Norte. Papéis Avulsos de Zoologia, v. 64, e202464014, 2024.",
                "GRIMALDI, D.; ENGEL, M. S. Evolution of the Insects. Cambridge University Press, 2005.",
                "HORTAL, J. et al. Seven shortfalls that beset large-scale knowledge of biodiversity. Annual Review of Ecology, Evolution, and Systematics, v. 46, p. 523–549, 2015.",
                "HOWELL, W. M.; BLACK, D. A. Controlled silver-staining of nucleolus organizer regions with a protective colloidal developer. Experientia, v. 36, n. 8, p. 1014–1015, 1980.",
                "PINKEL, D.; STRAUME, T.; GRAY, J. W. Cytogenetic analysis using quantitative, high-sensitivity, fluorescence hybridization. PNAS, v. 83, n. 9, p. 2934–2938, 1986.",
                "SOUZA, J. M. G. A. et al. Sexual dimorphism and morphological variation in the wings of two morphotypes of Anastrepha fraterculus species complex. Biota Amazônia, v. 12, n. 1, p. 26–30, 2022.",
                "SUMNER, A. T. A simple technique for demonstrating centromeric heterochromatin. Experimental Cell Research, v. 75, n. 1, p. 304–306, 1972.",
                "ZUCCHI, R. A.; MORAES, R. C. B. Fruit flies in Brazil: Anastrepha and Ceratitis (Diptera, Tephritidae). 2. ed. FEALQ, 2023. p. 1–25."
            ]
        },
        {
            codigo: "PVA24203-2025",
            tituloHtml:
                "Diversidade de moscas-das-frutas (Diptera: Tephritidae), seus parasitoides e entomofauna associada a plantas hospedeiras nas Zonas de Proteção Ambiental (ZPAs) de Natal, Rio Grande do Norte",
            tituloTexto:
                "Diversidade de moscas-das-frutas (Diptera: Tephritidae), seus parasitoides e entomofauna associada a plantas hospedeiras nas Zonas de Proteção Ambiental (ZPAs) de Natal, Rio Grande do Norte",
            tipo: "EXTERNO",
            subtipo: "1ª Renovação",
            natureza: "Projeto de Pesquisa",
            tipoPesquisa: "Pesquisa Básica",
            situacaoSigaa: "RENOVADO",
            statusVisual: "renov",
            statusLabel: "Renovado",
            categoriaPeriodo: "recente",
            periodo: "01/09/2026 a 31/08/2027",
            edital: "Projeto Externo (Resolução 001/2022 – CONSEPE/CONSAD)",
            cota: "1ª Renovação (aprovado em 19/04/2026)",
            processo: "23077.161988/2025-51",
            unidade: "CB – Departamento de Biologia Celular e Genética (DBG)",
            centro: "Centro de Biociências (CB)",
            email: "joao.maria.alencar@ufrn.br",
            area: "Ciências Biológicas / Zoologia / Taxonomia dos Grupos Recentes",
            grupo: "Estudo da Biologia, Ecologia e Genética das Moscas-das-Frutas (GCA012-00)",
            linha: "Sistemática e Ecologia de Insetos",
            palavrasChave: [
                "Moscas-das-frutas",
                "Hospedeiros vegetais",
                "Parasitoides",
                "ZPAs de Natal",
                "Redes tritróficas"
            ],
            resumoHtml:
                "As Zonas de Proteção Ambiental (ZPAs) de Natal, RN, representam fragmentos de Mata Atlântica e ecossistemas costeiros associados em meio à matriz urbana. O projeto caracteriza a comunidade de moscas-das-frutas (Diptera: Tephritidae), seus parasitoides (Hymenoptera) e a entomofauna associada a frutos hospedeiros nas ZPAs, combinando coletas de campo (frutos e armadilhas McPhail) com revisão do acervo entomológico histórico do Labmosca, gerando subsídios para conservação da biodiversidade urbana e manejo integrado de pragas.",
            justificativaHtml:
                "<p>Instituídas pelo Plano Diretor de Natal (Lei Complementar nº 082/2007), as dez ZPAs funcionam como refúgios de Mata Atlântica, dunas e tabuleiros costeiros. Compreender quais tefritídeos e inimigos naturais habitam esses fragmentos permite avaliar seu papel ecológico tanto na conservação quanto na dinâmica de espécies de importância agrícola no Rio Grande do Norte.</p>",
            objetivoGeralHtml:
                "Estudar a composição e diversidade de moscas-das-frutas (Diptera: Tephritidae), seus parasitoides e a entomofauna associada a frutos de plantas hospedeiras nas Zonas de Proteção Ambiental (ZPAs) de Natal, RN, caracterizando suas interações ecológicas.",
            objetivosEspecificosHtml: [
                "Coletar frutos de plantas hospedeiras silvestres e cultivadas nas ZPAs de Natal.",
                "Utilizar armadilhas McPhail com proteína hidrolisada de milho a 5% para monitoramento semanal.",
                "Obter adultos de moscas-das-frutas, parasitoides e insetos associados via criação (rearing) em laboratório.",
                "Analisar o acervo histórico do Labmosca referente a coletas prévias nas áreas das ZPAs.",
                "Identificar taxonomicamente os espécimes de Tephritidae, Hymenoptera e demais grupos obtidos e mapear suas plantas hospedeiras."
            ],
            problemasPesquisaHtml: [
                "Qual a composição da fauna de moscas-das-frutas (Tephritidae) e seus parasitoides associados a frutos hospedeiros nas ZPAs de Natal?",
                "Quais são as principais plantas hospedeiras que sustentam as populações desses insetos nos fragmentos de Mata Atlântica urbanos?"
            ],
            metodoHtml: [
                "<strong>Coleta de campo e acervo:</strong> Coleta direta de frutos (georreferenciados em aplicativo móvel) transportados em bandejas com vermiculita e voil, armadilhas McPhail semanais (proteína hidrolisada 5%, preservação em álcool 70%) e levantamento retrospectivo de espécimes históricos do Labmosca.",
                "<strong>Triagem e conservação:</strong> Pesagem dos frutos, peneiramento semanal da vermiculita para recuperação de imaturos, manutenção em recipientes de emergência, autoclavagem (1 atm / 120 °C por 20 min), contagem e sexagem sob estereomicroscópio.",
                "<strong>Identificação taxonômica:</strong> Chaves dicotômicas para <i>Anastrepha</i> e <i>Ceratitis</i>, montagem permanente e morfometria microscópica do acúleo para espécies crípticas, e identificação especializada dos parasitoides e entomofauna associada."
            ],
            resultadosEsperadosHtml: [
                "Inventário taxonômico de Tephritidae e parasitoides nas ZPAs de Natal e mapeamento das interações tritróficas planta–mosca–parasitoide.",
                "Subsídios técnicos à gestão das ZPAs e ao Manejo Integrado de Pragas (MIP) regional.",
                "Ampliação e curadoria da Coleção Entomológica Adalberto Antônio Varela Freire com espécimes-testemunho georreferenciados."
            ],
            equipe: [
                { nome: "João Maria Gomes Alencar de Souza", categoria: "Docente", funcao: "Coordenador(a)", ch: "8h" },
                { nome: "Anamaria Dal Molin", categoria: "Docente", funcao: "Coordenador(a) Adjunto(a)", ch: "8h" },
                { nome: "João Victor Nicacio Basílio", categoria: "Discente", funcao: "Colaborador(a)", ch: "20h" },
                { nome: "Ítalo Sérgio de Oliveira Costa", categoria: "Externo", funcao: "Colaborador(a)", ch: "6h" },
                { nome: "Rafael Sobral Alves", categoria: "Externo", funcao: "Colaborador(a)", ch: "4h" },
                { nome: "Bryan Andre de Lima Egli", categoria: "Discente", funcao: "Colaborador(a)", ch: "2h" },
                { nome: "Maria Eloisa Gomes Teixeira Peixoto", categoria: "Discente", funcao: "Colaborador(a)", ch: "2h" }
            ],
            planos: [
                {
                    tituloHtml:
                        "Levantamento de Moscas-das-Frutas (Diptera: Tephritidae), seus Parasitoides e Entomofauna na Zona de Proteção Ambiental 5 (ZPA-05) – Região de Lagoinha.",
                    alunos: ["Pedro Vítor Carvalho Ferreira da Silva"],
                    bolsa: "VOLUNTÁRIO (IC)",
                    situacao: "FINALIZADO"
                },
                {
                    tituloHtml:
                        "Levantamento de Moscas-das-Frutas (Diptera: Tephritidae), seus Parasitoides e Entomofauna na Zona de Proteção Ambiental 7 (ZPA-07) – Forte dos ReisMagos e seu Entorno.",
                    alunos: ["Wesllen Dhenmyz Brito Ferreira"],
                    bolsa: "VOLUNTÁRIO (IC)",
                    situacao: "FINALIZADO"
                },
                {
                    tituloHtml:
                        "Percepção Pública e Conhecimento Etnozoológico sobre Moscas-das-Frutas (Diptera: Tephritidae) na Matriz Urbana de Natal, RN.",
                    alunos: ["Sara Crhistiny Medeiros da Cruz"],
                    bolsa: "VOLUNTÁRIO (IC)",
                    situacao: "FINALIZADO"
                },
                {
                    tituloHtml:
                        "Levantamento de Moscas-das-Frutas (Diptera: Tephritidae), seus Parasitoides e entomofauna na Zona de Proteção Ambiental 6 (ZPA-6) - Morro do Careca eDunas Associadas.",
                    alunos: ["Marcia Vitoria Fernandes Ferreira"],
                    bolsa: "VOLUNTÁRIO (IC)",
                    situacao: "FINALIZADO"
                },
                {
                    tituloHtml:
                        "Levantamento de Moscas-das-Frutas (Diptera: Tephritidae), seus Parasitoides e entomofauna na Zona de Proteção Ambiental 8 (ZPA-08) – Estuário do RioPotengi e Manguezal.",
                    alunos: ["Andryeli Jeniffer dos Santos Oliveira"],
                    bolsa: "VOLUNTÁRIO (IC)",
                    situacao: "FINALIZADO"
                },
                {
                    tituloHtml:
                        "Diversidade de Moscas-das-Frutas (Diptera: Tephritidae), seus Parasitoides e entomofauna na Zona de Proteção Ambiental 2 (ZPA-2) - Parque Estadual dasDunas de Natal \"Jornalista Luiz Maria Alves\".",
                    alunos: ["Mateus Amaral da Silva"],
                    bolsa: "VOLUNTÁRIO (IC)",
                    situacao: "FINALIZADO"
                },
                {
                    tituloHtml:
                        "Levantamento de Moscas-das-Frutas (Diptera: Tephritidae), seus Parasitoides e entomofauna na Zona de Proteção Ambiental 1 (ZPA-01) – Parque da CidadeDom Nivaldo Monte.",
                    alunos: ["Ronald Wictor Avelino de Lima"],
                    bolsa: "VOLUNTÁRIO (IC)",
                    situacao: "FINALIZADO"
                },
                {
                    tituloHtml:
                        "Estacionalidade e redes tritróficas de moscas-das-frutas (Diptera: Tephritidae) e seus parasitoides (Hymenoptera) na Zona de Proteção Ambiental 7 (ZPA-07),Natal, Rio Grande do Norte.",
                    alunos: ["Wesllen Dhenmyz Brito Ferreira"],
                    bolsa: "VOLUNTÁRIO (IC)",
                    situacao: "EM ANDAMENTO"
                },
                {
                    tituloHtml:
                        "Diversidade e Associações Ecológicas de Moscas-Soldado (Diptera: Stratiomyidae) nas Zonas de Proteção Ambiental (ZPAs) de Natal, Rio Grande do Norte.",
                    alunos: ["Marcia Vitoria Fernandes Ferreira"],
                    bolsa: "VOLUNTÁRIO (IC)",
                    situacao: "EM ANDAMENTO"
                },
                {
                    tituloHtml:
                        "Diversidade de moscas frugívoras da família Lonchaeidae (Diptera: Tephritoidea) na Zona de Proteção Ambiental 2 (ZPA-2) - Parque Estadual das Dunas deNatal \"Jornalista Luiz Maria Alves\".",
                    alunos: ["Guilherme Marques Fernandes"],
                    bolsa: "VOLUNTÁRIO (IC)",
                    situacao: "EM ANDAMENTO"
                },
                {
                    tituloHtml:
                        "Diversidade e associações tritróficas de vespas parasitoides (Hymenoptera: Braconidae, Figitidae e Pteromalidae) associadas a moscas-das-frutas e bichos-das-frutas (Diptera: Tephritidae e Lonchaeidae) nas Zonas de Proteção Ambiental de Natal, Rio Grande do Norte.",
                    alunos: ["Pedro Vítor Carvalho Ferreira da Silva"],
                    bolsa: "VOLUNTÁRIO (IC)",
                    situacao: "EM ANDAMENTO"
                },
                {
                    tituloHtml:
                        "Estacionalidade e Redes de Interações Tritróficas de Moscas-das-Frutas (Diptera: Tephritidae), seus Parasitoides e Plantas Hospedeiras na Zona de ProteçãoAmbiental 2 (ZPA-2) - Parque Estadual das Dunas de Natal.",
                    alunos: ["Mateus Amaral da Silva"],
                    bolsa: "VOLUNTÁRIO (IC)",
                    situacao: "EM ANDAMENTO"
                },
                {
                    tituloHtml:
                        "Diversidade e distribuição espacial de Coleoptera (Insecta) no gradiente ecológico da Zona de Proteção Ambiental 2 (ZPA-2) - Parque Estadual das Dunas doNatal \"Jornalista Luiz Maria Alves\".",
                    alunos: ["Felipe Alves da Silveira"],
                    bolsa: "VOLUNTÁRIO (IC)",
                    situacao: "EM ANDAMENTO"
                }
            ],
            referencias: [
                "ARAÚJO, E. L.; FERNANDES, E. C. Moscas-das-frutas, suas plantas hospedeiras e parasitoides no estado do Rio Grande do Norte. In: ZUCCHI, R. A. et al. (org.). Moscas-das-frutas no Brasil. Holos, 2010. p. 739–752.",
                "CANAL, N. A.; ZUCCHI, R. A. Parasitoides – Braconidae. In: MALAVASI, A.; ZUCCHI, R. A. (Ed.). Moscas-das-frutas de importância econômica no Brasil. Holos, 2000. p. 119–126.",
                "GUIMARÃES, J. A.; ZUCCHI, R. A.; TAUFIK, M. Parasitoid-induced mortality of Anastrepha spp. in guava orchards in northern Minas Gerais. Neotropical Entomology, v. 32, n. 2, p. 329–335, 2003.",
                "MALAVASI, A.; ZUCCHI, R. A. (Ed.). Moscas-das-frutas de importância econômica no Brasil: conhecimento básico e aplicado. Holos, 2000.",
                "NATAL (Município). Lei Complementar nº 082/2007 – Plano Diretor de Natal. Diário Oficial do Município, 22 jun. 2007.",
                "NORRBOM, A. L. et al. Anastrepha and Toxotrypana: descriptions, illustrations, and interactive keys. USDA, 2000.",
                "PARMESAN, C. Ecological and evolutionary responses to recent climate change. Annual Review of Ecology, Evolution, and Systematics, v. 37, p. 637–669, 2006.",
                "PARRA, J. R. P.; BOTELHO, P. S. M.; CORRÊA-FERREIRA, B. S. Controle biológico: uma visão geral. In: Controle Biológico no Brasil. Manole, 2015. p. 1–25."
            ]
        },
        {
            codigo: "PVA24205-2025",
            tituloHtml:
                "Diversidade de moscas-das-frutas (Diptera: Tephritidae) e seus parasitoides em hospedeiros vegetais em pomares domésticos do Agreste Litoral Sul do Rio Grande do Norte",
            tituloTexto:
                "Diversidade de moscas-das-frutas (Diptera: Tephritidae) e seus parasitoides em hospedeiros vegetais em pomares domésticos do Agreste Litoral Sul do Rio Grande do Norte",
            tipo: "EXTERNO",
            subtipo: "Projeto Novo",
            natureza: "Projeto de Pesquisa",
            tipoPesquisa: "Pesquisa Básica",
            situacaoSigaa: "EM EXECUÇÃO (vigência cadastrada até 31/08/2026)",
            statusVisual: "exec",
            statusLabel: "Em execução (SIGAA)",
            categoriaPeriodo: "recente",
            periodo: "01/09/2025 a 31/08/2026",
            notaHtml:
                "No SIGAA, o projeto permanece com situação <strong>EM EXECUÇÃO</strong>, embora a vigência cadastrada tenha se encerrado em 31/08/2026 (com seus planos de trabalho já finalizados).",
            edital: "Projeto Externo (Resolução 130/2018 – CONSEPE)",
            cota: "Validado em 16/12/2025",
            processo: "23077.161994/2025-16",
            unidade: "CB – Departamento de Biologia Celular e Genética (DBG)",
            centro: "Centro de Biociências (CB)",
            email: "joao.maria.alencar@ufrn.br",
            area: "Ciências Biológicas / Zoologia / Taxonomia dos Grupos Recentes",
            grupo: "Estudo da Biologia, Ecologia e Genética das Moscas-das-Frutas (GCA012-00)",
            linha: "Sistemática e Ecologia de Insetos",
            palavrasChave: [
                "Moscas-das-frutas",
                "Hospedeiros vegetais",
                "Parasitoides",
                "Pomares domésticos",
                "Agreste Litoral Sul"
            ],
            resumoHtml:
                "Pomares domésticos (quintais produtivos) mantêm alta diversidade de fruteiras em áreas reduzidas, funcionando como reservatórios tanto para pragas quanto para agentes de controle biológico. Este projeto caracteriza a comunidade de moscas-das-frutas (Diptera: Tephritidae) e seus parasitoides (Hymenoptera: Braconidae) associados a frutos de hospedeiros como goiaba (<i>Psidium guajava</i>), manga (<i>Mangifera indica</i>), seriguela (<i>Spondias purpurea</i>) e cajarana no Agreste Litoral Sul potiguar.",
            justificativaHtml:
                "<p>Embora estudos no RN se concentrem frequentemente em pomares comerciais do semiárido, a composição de espécies, a preferência por hospedeiros e os índices de parasitismo em quintais do Agreste Litoral Sul ainda apresentavam lacuna de conhecimento relevante para o manejo integrado de pragas na agricultura familiar e comercial.</p>",
            objetivoGeralHtml:
                "Realizar o levantamento da diversidade de espécies de moscas-das-frutas (Diptera: Tephritidae) e seus parasitoides (Hymenoptera: Braconidae) associados a frutos de plantas hospedeiras em pomares domésticos de municípios do Agreste Litoral Sul do Rio Grande do Norte.",
            objetivosEspecificosHtml: [
                "Coletar frutos hospedeiros potenciais (ex.: <i>Psidium guajava</i>, <i>Mangifera indica</i>, <i>Spondias purpurea</i> e <i>Spondias</i> sp.) em pomares domésticos selecionados.",
                "Obter espécimes adultos de moscas-das-frutas e parasitoides em laboratório.",
                "Identificar taxonomicamente Tephritidae e Braconidae obtidos.",
                "Determinar índices de infestação e percentuais de parasitismo para cada hospedeiro amostrado.",
                "Listar as espécies vegetais que atuam como hospedeiras de moscas-das-frutas e parasitoides nos ambientes avaliados."
            ],
            problemasPesquisaHtml: [
                "Qual a diversidade de moscas-das-frutas (Tephritidae) e parasitoides (Braconidae) presente em pomares domésticos no Agreste Litoral Sul potiguar?",
                "Quais são as principais plantas hospedeiras que sustentam essas populações?",
                "Existem diferenças nos índices de infestação e parasitismo entre os hospedeiros amostrados?"
            ],
            metodoHtml: [
                "<strong>Áreas e coleta:</strong> Coletas quinzenais durante 12 meses em pomares domésticos de municípios do Agreste Litoral Sul (ex.: Várzea, Espírito Santo, Goianinha, Canguaretama e Santo Antônio), com registro de coordenadas via GPS.",
                "<strong>Processamento e identificação:</strong> Contagem e pesagem dos frutos, incubação sobre vermiculita esterilizada, peneiramento após cerca de 15 dias, emergência controlada, preservação em álcool 70% e identificação por chaves taxonômicas (<i>Anastrepha</i>/acúleo, <i>Ceratitis capitata</i> e Braconidae).",
                "<strong>Índices ecológicos:</strong> Infestação (pupários/kg de fruto e pupários/fruto) e percentual de parasitismo ((parasitoides emergidos / total de pupários) × 100)."
            ],
            resultadosEsperadosHtml: [
                "Inventário inédito de Tephritidae, Braconidae e interações tritróficas em quintais do Agreste Litoral Sul do RN.",
                "Tabelas comparativas de infestação e parasitismo para suporte ao Manejo Integrado de Pragas (MIP).",
                "Ampliação da Coleção Entomológica Adalberto Antônio Varela Freire."
            ],
            equipe: [
                { nome: "João Maria Gomes Alencar de Souza", categoria: "Docente", funcao: "Coordenador(a)", ch: "8h" },
                { nome: "João Victor Nicacio Basílio", categoria: "Discente", funcao: "Colaborador(a)", ch: "20h" },
                { nome: "Maria Eloisa Gomes Teixeira Peixoto", categoria: "Discente", funcao: "Colaborador(a)", ch: "20h" }
            ],
            planos: [
                {
                    tituloHtml:
                        "Levantamento de Moscas-das-Frutas (Diptera: Tephritidae) e seus Parasitoides em Pomares Domésticos no Município de Espírito Santo, Rio Grande do Norte.",
                    alunos: ["Gabrielly Alves do Nascimento"],
                    bolsa: "VOLUNTÁRIO (IC)",
                    situacao: "FINALIZADO"
                },
                {
                    tituloHtml:
                        "Levantamento de Moscas-das-Frutas (Diptera: Tephritidae) e seus Parasitoides em Pomares Domésticos no Município de Várzea, Rio Grande do Norte.",
                    alunos: ["Ronald Wictor Avelino de Lima"],
                    bolsa: "VOLUNTÁRIO (IC)",
                    situacao: "FINALIZADO"
                }
            ],
            referencias: [
                "ALVARENGA, C. D. et al. Moscas-das-frutas (Diptera: Tephritidae) e seus parasitoides em plantas hospedeiras de três municípios do norte de Minas Gerais. Arquivos do Instituto Biológico, v. 76, n. 2, p. 195–204, 2009.",
                "ARAÚJO, E. L.; ZUCCHI, R. A. Parasitóides (Hymenoptera: Braconidae) de moscas-das-frutas na região de Mossoró/Assu, RN. Arquivos do Instituto Biológico, v. 69, n. 2, p. 65–68, 2002.",
                "ARAÚJO, E. L.; ZUCCHI, R. A. Moscas-das-frutas no Semi-Árido do Rio Grande do Norte: plantas hospedeiras e índices de infestação. Neotropical Entomology, v. 32, n. 2, p. 295–300, 2003.",
                "BOMFIM, D. A. et al. Biodiversidade de moscas-das-frutas em matas nativas e pomares domésticos no Tocantins. Revista Brasileira de Entomologia, v. 51, n. 2, p. 217–223, 2007.",
                "CANAL, N. A.; ZUCCHI, R. A. Parasitoides – Braconidae. In: MALAVASI, A.; ZUCCHI, R. A. (Ed.). Moscas-das-frutas de importância econômica no Brasil. Holos, 2000. p. 119–126.",
                "WHARTON, R. A. Subfamily Opiinae. In: Manual of the New World genera of the family Braconidae (Hymenoptera). 1997. p. 378–430.",
                "ZUCCHI, R. A. Taxonomia. In: MALAVASI, A.; ZUCCHI, R. A. (Ed.). Moscas-das-frutas de importância econômica no Brasil. Holos, 2000. p. 13–24."
            ]
        },
        {
            codigo: "PVA1573-2008",
            tituloHtml:
                "Variações fenotípicas em espécies de moscas-das-frutas (Diptera: Tephritidae) em resposta a densidade larval",
            tituloTexto:
                "Variações fenotípicas em espécies de moscas-das-frutas (Diptera: Tephritidae) em resposta a densidade larval",
            tipo: "INTERNO",
            subtipo: "Projeto Histórico",
            natureza: "Projeto de Pesquisa",
            tipoPesquisa: "Pesquisa Básica",
            situacaoSigaa: "FINALIZADO (cota 2008–2009)",
            statusVisual: "hist",
            statusLabel: "Histórico (2008–2009)",
            categoriaPeriodo: "historico",
            periodo: "01/08/2008 a 31/07/2009",
            edital: "Distribuição de Bolsas de Iniciação Científica (PIBIC e PROPESQ)",
            cota: "2008–2009 (01/08/2008 a 31/07/2009)",
            processo: "Não informado no SIGAA",
            unidade: "CB – Departamento de Biologia Celular e Genética (DBG)",
            centro: "Centro de Biociências (CB)",
            email: "joao.maria.alencar@ufrn.br",
            area: "Ciências Biológicas / Zoologia / Taxonomia dos Grupos Recentes",
            grupo: "Estudo da Biologia, Ecologia e Genética das Moscas-das-Frutas (GCA012-00)",
            linha: "Comportamento de moscas-das-frutas",
            palavrasChave: [
                "Anastrepha fraterculus",
                "Tephritidae",
                "Assimetria flutuante",
                "Ovipositor",
                "Hibridização"
            ],
            resumoHtml:
                "Avaliação da assimetria flutuante nos dentes do ápice do ovipositor em amostras de populações simpátricas e alopátricas e em híbridos do complexo <i>Anastrepha fraterculus</i> (Diptera: Tephritidae).",
            justificativaHtml:
                "<p>Projeto histórico vinculado ao plano de iniciação científica (PROPESQ) da cota 2008–2009 sob orientação do Prof. Dr. João Maria Gomes Alencar de Souza.</p>",
            objetivoGeralHtml:
                "Descrever os níveis de assimetria nos dentes do ápice do ovipositor em amostras do complexo <i>Anastrepha fraterculus</i> e avaliar o efeito da hibridização sobre essa assimetria.",
            objetivosEspecificosHtml: [
                "Descrever os níveis de assimetria nos dentes do ápice do ovipositor em amostras de <i>A.</i> sp. 1 aff. <i>fraterculus</i> e <i>A.</i> sp. 2 aff. <i>fraterculus</i> oriundas de populações simpátricas ou alopátricas com diferentes regimes climáticos e híbridos do complexo <i>Anastrepha fraterculus</i>.",
                "Avaliar se a hibridização entre as duas espécies evolutivamente próximas promove mudança no nível de assimetria."
            ],
            metodoHtml: [
                "<strong>Preparação e contagem:</strong> Retirada dos ovipositores com estilete, montagem entre lâmina e lamínula, fotodocumentação em estereomicroscópio com microcâmera digital e contagem bilateral dos dentes para cálculo de assimetria."
            ],
            equipe: [
                { nome: "João Maria Gomes Alencar de Souza", categoria: "Docente", funcao: "Coordenador(a)", ch: "—" }
            ],
            planos: [
                {
                    tituloHtml:
                        "Assimetria nos dentes do ápice do ovipositor em espécies e híbridos do complexo <i>Anastrepha fraterculus</i> (Diptera: Tephritidae).",
                    alunos: ["Alice de Castro Canela"],
                    bolsa: "PROPESQ (IC)",
                    situacao: "FINALIZADO"
                }
            ],
            referencias: []
        },
        {
            codigo: "PVA10986-2014",
            tituloHtml:
                "Biodiversidade de moscas-das-frutas do gênero <i>Anastrepha</i> (Diptera: Tephritidae) e suas interações com o endossimbionte <i>Wolbachia</i> e parasitoide (Hymenoptera: Braconidae) em uma área de Tabuleiro Costeiro do Rio Grande do Norte",
            tituloTexto:
                "Biodiversidade de moscas-das-frutas do gênero Anastrepha (Diptera: Tephritidae) e suas interações com o endossimbionte Wolbachia e parasitoide (Hymenoptera: Braconidae) em uma área de Tabuleiro Costeiro do Rio Grande do Norte",
            tipo: "EXTERNO",
            subtipo: "Projeto Novo",
            natureza: "Projeto de Pesquisa",
            tipoPesquisa: "Não informado no SIGAA",
            situacaoSigaa: "EM EXECUÇÃO (registro histórico 2014–2016)",
            statusVisual: "hist",
            statusLabel: "Histórico (2014–2016)",
            categoriaPeriodo: "historico",
            periodo: "30/01/2014 a 30/01/2016",
            notaHtml:
                "Consta no SIGAA como <strong>EM EXECUÇÃO</strong>, porém o período cadastrado refere-se ao biênio <strong>2014–2016</strong> (acervo histórico do laboratório).",
            edital: "Projeto Externo",
            cota: "Sem cota PIBIC cadastrada",
            processo: "Não informado no SIGAA",
            unidade: "CB – Departamento de Biologia Celular e Genética (DBG)",
            centro: "Centro de Biociências (CB)",
            email: "jmsouza@cb.ufrn.br",
            area: "Ciências Biológicas / Zoologia / Zoologia Aplicada / Controle Populacional de Animais",
            grupo: "Estudo da Biologia, Ecologia e Genética das Moscas-das-Frutas (GCA012-00)",
            linha: "Biologia, Ecologia e Genética das moscas-das-frutas",
            palavrasChave: [
                "Tephritidae",
                "Moscas-das-frutas",
                "Wolbachia",
                "Parasitoide",
                "Tabuleiro Costeiro"
            ],
            resumoHtml:
                "Investigação da diversidade de moscas-das-frutas do gênero <i>Anastrepha</i> (Diptera: Tephritidae), suas plantas hospedeiras silvestres, parasitoides associados (Hymenoptera: Braconidae) e linhagens do endossimbionte intracelular <i>Wolbachia</i> (gene <i>wsp</i>) em área de tabuleiro costeiro na Base Militar da Barreira do Inferno, Rio Grande do Norte, incluindo análises de incompatibilidade citoplasmática e filogenia molecular.",
            justificativaHtml:
                "<p>Os tabuleiros costeiros abrigam flora nativa com hospedeiros pouco estudados fora dos polos agrícolas comerciais. Prospectar espécies de tefritídeos, parasitoides e linhagens de <i>Wolbachia</i> nessas áreas amplia o conhecimento sobre transmissão horizontal, especiação e potencial de controle biológico no RN.</p>",
            objetivoGeralHtml:
                "Identificar espécies de tefritídeos e seus parasitoides e caracterizar molecularmente as linhagens de <i>Wolbachia</i> presentes nos hospedeiros em área de tabuleiro costeiro localizada na Base Militar da Barreira do Inferno, RN.",
            objetivosEspecificosHtml: [
                "Identificar hospedeiros silvestres de espécies de moscas-das-frutas.",
                "Realizar levantamento populacional via coleta de frutos e armadilhas McPhail.",
                "Determinar índices de infestação, MAD e índices de parasitismo.",
                "Prospectar, caracterizar supergrupos e estimar a densidade populacional de <i>Wolbachia</i> por marcadores moleculares.",
                "Comparar filogeneticamente as linhagens identificadas com sequências conhecidas de outros hospedeiros."
            ],
            metodoHtml: [
                "<strong>Amostragem de campo e índices:</strong> Coleta de frutos e armadilhas McPhail com hidrolisado enzimático de proteínas a 5% (revisão a cada 7 dias). Cálculo de MAD, índice de infestação (pupas/fruto) e índice de parasitismo (IP).",
                "<strong>Extração de DNA e PCR:</strong> Protocolo adaptado de \"Single fly DNA extraction\" (Jowett, 1986), tratamento com RNase A e amplificação do gene <i>wsp</i> (iniciadores 81F e 691R) e controle eucariótico 28S rDNA em géis de agarose 1%.",
                "<strong>Sequenciamento e filogenia:</strong> Purificação, sequenciamento automático com BigDye 2.0 (iniciadores DF2 e DR2; ABI-377), alinhamento em ClustalW/BioEdit, haplótipos no DnaSP v5, seleção de modelo no Modeltest e inferência por Máxima Verossimilhança no MEGA4."
            ],
            equipe: [
                { nome: "João Maria Gomes Alencar de Souza", categoria: "Docente", funcao: "Coordenador(a)", ch: "10h" },
                { nome: "Francisco Pepino de Macedo", categoria: "Docente", funcao: "Coordenador(a) Adjunto(a)", ch: "10h" },
                { nome: "Lucia Maria de Almeida", categoria: "Docente", funcao: "Colaborador(a)", ch: "10h" },
                { nome: "Mayara Madja Fernandes Medeiros Santos", categoria: "Servidor", funcao: "Colaborador(a)", ch: "10h" },
                { nome: "Tibério Graco Araújo da Silva", categoria: "Servidor", funcao: "Colaborador(a)", ch: "10h" }
            ],
            planos: [],
            referencias: [
                "ARAÚJO, E. L. et al. Moscas-das-Frutas (Diptera: Tephritidae) no Semi-Árido do Rio Grande do Norte. Neotropical Entomology, v. 34, n. 6, p. 889–894, 2005.",
                "BALDO, L.; WERREN, J. H. Revisiting Wolbachia supergroup typing based on wsp. Current Microbiology, v. 55, p. 81–87, 2007.",
                "COSCRATO, V. E. et al. Wolbachia in Anastrepha Fruit Flies (Diptera: Tephritidae). 2009.",
                "HILGENBOECKER, K. et al. How many species are infected with Wolbachia? FEMS Microbiology Letters, v. 281, p. 215–220, 2008.",
                "ROCHA, L. S. et al. Occurrence of Wolbachia in Brazilian samples of Ceratitis capitata. Neotropical Entomology, v. 34, p. 1013–1015, 2005.",
                "SELIVON, D. et al. Wolbachia endosymbiont in a species of Anastrepha fraterculus complex. Invertebrate Reproduction & Development, v. 42, p. 121–127, 2002.",
                "WERREN, J. H.; GUO, L. R.; WINDSOR, D. Distribution of Wolbachia in neotropical arthropods. Proc. R. Soc. Lond. B, v. 262, p. 197–204, 1995.",
                "ZHOU, W.; ROUSSET, F.; O'NEILL, S. Phylogeny and PCR based classification of Wolbachia strains using wsp gene sequences. Proc. R. Soc. Lond. B, v. 261, p. 55–63, 1998."
            ]
        },
        {
            codigo: "PVA8656-2012",
            tituloHtml:
                "A importância dos caracteres morfológicos na escolha de parceiros sexuais na espécie de moscas-das-frutas <i>Anastrepha obliqua</i> (Diptera: Tephritidae)",
            tituloTexto:
                "A importância dos caracteres morfológicos na escolha de parceiros sexuais na espécie de moscas-das-frutas Anastrepha obliqua (Diptera: Tephritidae)",
            tipo: "INTERNO",
            subtipo: "Projeto Novo",
            natureza: "Projeto de Pesquisa",
            tipoPesquisa: "Não informado no SIGAA",
            situacaoSigaa: "EM EXECUÇÃO (cota histórica 2012–2013)",
            statusVisual: "hist",
            statusLabel: "Histórico (2012–2013)",
            categoriaPeriodo: "historico",
            periodo: "01/08/2012 a 31/07/2013",
            notaHtml:
                "Consta no SIGAA como <strong>EM EXECUÇÃO</strong>, porém a cota vinculada corresponde ao período <strong>2012–2013</strong> (acervo histórico do laboratório). Nota editorial: o texto original do SIGAA também cita contextualização referente a <i>Anastrepha zenildae</i> na justificativa/resumo.",
            edital: "Edital PIBIC / PIBIC-AF / PIBIT 2012–2013",
            cota: "2012–2013 (01/08/2012 a 31/07/2013)",
            processo: "Não informado no SIGAA",
            unidade: "CB – Departamento de Biologia Celular e Genética (DBG)",
            centro: "Centro de Biociências (CB)",
            email: "jmsouza@cb.ufrn.br",
            area: "Ciências Biológicas / Zoologia / Zoologia Aplicada / Controle Populacional de Animais",
            grupo: "Estudo da Biologia, Ecologia e Genética das Moscas-das-Frutas (GCA012-00)",
            linha: "Comportamento de moscas-das-frutas",
            palavrasChave: [
                "Anastrepha",
                "Tephritidae",
                "Seleção sexual",
                "Morfometria",
                "Comportamento"
            ],
            resumoHtml:
                "Compreender os fatores comportamentais e morfológicos que regem a seleção sexual em <i>Anastrepha</i> subsidia programas de monitoramento e a Técnica do Inseto Estéril (TIE). Este projeto avalia a competição entre machos na formação de <i>lek</i>, a aceitação pelas fêmeas e a influência de caracteres morfométricos e merísticos (como cerdas da placa frontal e medidas alares/corporais) no sucesso de cópula de <i>Anastrepha obliqua</i>.",
            justificativaHtml:
                "<p>Como o Rio Grande do Norte concentra áreas expressivas de fruticultura voltadas à exportação e mantém área livre de <i>Anastrepha grandis</i>, estudos sobre comportamento reprodutivo natural e assimetria flutuante auxiliam no aperfeiçoamento de estratégias de controle e na formação interdisciplinar de estudantes em entomologia, ecologia e genética.</p>",
            objetivoGeralHtml:
                "Investigar o papel dos caracteres morfológicos na seleção sexual de <i>Anastrepha obliqua</i>.",
            objetivosEspecificosHtml: [
                "Avaliar o grau de competitividade entre machos e identificar aspectos do comportamento de corte que influenciam a receptividade feminina.",
                "Identificar diferenças morfológicas (comprimento e forma das asas, comprimento do corpo, pernas e número/assimetria de cerdas da placa frontal) entre machos aceitos e rejeitados durante a corte e cópula."
            ],
            metodoHtml: [
                "<strong>Criação e arenas experimentais:</strong> Espécimes de <i>A. obliqua</i> obtidos de goiaba e manga mantidos a 23 ± 2 °C, UR 80 ± 5% e fotoperíodo 12:12 h. Unidades experimentais com 6 machos e 1 fêmea (virgens, 14–16 dias pós-eclosão) observadas pelo método de \"todas as ocorrências\" por até 6 h.",
                "<strong>Análise morfológica e assimetria:</strong> Classificação dos machos conforme vitória/derrota no <i>lek</i> e sucesso de cópula. Medição digital (Motic Images Plus 2.0) de asa, tórax, cabeça, face, tíbia e fêmur (1º e 3º pares) e contagem bilateral das cerdas frontais (|D − E|).",
                "<strong>Estatística:</strong> Teste de normalidade Kolmogorov–Smirnov, ANOVA (p &lt; 0,05), regressão logística múltipla e razão de chances (<i>odds ratio</i>) no software Statistica® 5.5."
            ],
            equipe: [
                { nome: "João Maria Gomes Alencar de Souza", categoria: "Docente", funcao: "Coordenador(a)", ch: "30h" },
                { nome: "Francisco Pepino de Macedo", categoria: "Docente", funcao: "Coordenador(a) Adjunto(a)", ch: "10h" },
                { nome: "Lucia Maria de Almeida", categoria: "Docente", funcao: "Colaborador(a)", ch: "10h" }
            ],
            planos: [],
            referencias: [
                "ALUJA, M. et al. Behavior and interactions between Anastrepha ludens and A. obliqua on field cage mango tree I. Fruit Flies of Economic Importance, 1983.",
                "ANDERSSON, M. Sexual Selection. Princeton University Press, 1994.",
                "CALKINS, C. O.; ASHLEY, T. R. The impact of poor quality of mass-reared Mediterranean fruit flies on the Sterile Insect Technique. Journal of Applied Entomology, v. 108, p. 401–408, 1989.",
                "MOLLER, A. P.; POMIANKOWSKI, A. Fluctuating asymmetry and sexual selection. Genetica, v. 89, p. 267–269, 1993.",
                "RODRIGUERO, M. S. et al. Morphometric traits and sexual selection in Medfly under field cage conditions. Florida Entomologist, 2002.",
                "SCIURANO, R. B. et al. Sexual selection on multivariate phenotype in Anastrepha fraterculus from Argentina. Florida Entomologist, v. 90, p. 163–170, 2007.",
                "SOUZA, J. M. G. A. et al. Asymmetry of frontal bristles and postocular setae in species and hybrids of Anastrepha fraterculus complex. Genetics and Molecular Biology, v. 30, n. 1, p. 145–151, 2007."
            ]
        },
        {
            codigo: "PVA8744-2012",
            tituloHtml:
                "Avaliação do potencial do endossimbionte <i>Wolbachia</i> no controle populacional de <i>Ceratitis capitata</i> (Diptera: Tephritidae) no Rio Grande do Norte",
            tituloTexto:
                "Avaliação do potencial do endossimbionte Wolbachia no controle populacional de Ceratitis capitata (Diptera: Tephritidae) no Rio Grande do Norte",
            tipo: "INTERNO",
            subtipo: "Projeto Novo",
            natureza: "Projeto de Pesquisa",
            tipoPesquisa: "Não informado no SIGAA",
            situacaoSigaa: "EM EXECUÇÃO (cota histórica 2012–2013)",
            statusVisual: "hist",
            statusLabel: "Histórico (2012–2013)",
            categoriaPeriodo: "historico",
            periodo: "01/08/2012 a 31/07/2013",
            notaHtml:
                "Consta no SIGAA como <strong>EM EXECUÇÃO</strong>, porém refere-se à cota <strong>2012–2013</strong>. A importação deste registro está parcial (o texto original foi interrompido na seção de PCR do gene eucariótico 28S rDNA); equipe, referências e planos ainda aguardam complementação.",
            edital: "Edital PIBIC / PIBIC-AF / PIBIT 2012–2013",
            cota: "2012–2013 (01/08/2012 a 31/07/2013)",
            processo: "Não informado no SIGAA",
            unidade: "CB – Departamento de Biologia Celular e Genética (DBG)",
            centro: "Centro de Biociências (CB)",
            email: "jmsouza@cb.ufrn.br",
            area: "Ciências Biológicas / Genética / Genética Molecular e de Microrganismos",
            grupo: "Estudo da Biologia, Ecologia e Genética das Moscas-das-Frutas (GCA012-00)",
            linha: "Biologia das interações simbióticas",
            palavrasChave: [
                "Wolbachia",
                "Tephritidae",
                "Incompatibilidade citoplasmática",
                "Ceratitis capitata"
            ],
            resumoHtml:
                "Estudo da diversidade de linhagens de <i>Wolbachia</i> e de testes de incompatibilidade citoplasmática (unidirecional e bidirecional) em cruzamentos intraespecíficos de <i>Ceratitis capitata</i> (Diptera: Tephritidae) no Rio Grande do Norte, por meio de amplificação via PCR do gene <i>wsp</i>, sequenciamento e análises filogenéticas.",
            justificativaHtml:
                "<p>A incompatibilidade citoplasmática induzida pela α-proteobactéria endossimbionte <i>Wolbachia</i> altera a viabilidade embrionária conforme o status de infecção dos parentais, representando uma ferramenta investigativa relevante para compreender dinâmicas reprodutivas e subsidiar alternativas de controle populacional em tefritídeos.</p>",
            objetivoGeralHtml:
                "Avaliar a ocorrência e a diversidade molecular de <i>Wolbachia</i> e testar seu potencial via incompatibilidade citoplasmática no controle populacional de <i>Ceratitis capitata</i> no Rio Grande do Norte.",
            objetivosEspecificosHtml: [
                "Registro parcial importado do SIGAA — objetivos específicos detalhados ainda não disponíveis neste arquivo."
            ],
            metodoHtml: [
                "<strong>Cruzamentos intraespecíficos:</strong> Caixas populacionais (30 × 30 × 30 cm; 7 a 15 casais) contemplando as quatro combinações de status de infecção (infectado × infectado, infectado × não infectado, não infectado × infectado e não infectado × não infectado).",
                "<strong>Extração de DNA e PCR:</strong> Extração individual do abdômen (Jowett, 1986) com tratamento por RNase A, seguida de amplificação do gene <i>wsp</i> (iniciadores 81F e 691R) e controle positivo/qualidade com o gene eucariótico 28S rDNA (linhagem controle de <i>C. capitata</i> segundo Rocha et al., 2005).",
                "<strong>Análise molecular:</strong> Sequenciamento dos fragmentos amplificados para análises filogenéticas (detalhes complementares do protocolo pendentes de importação integral do SIGAA)."
            ],
            equipe: [],
            planos: [],
            referencias: []
        }
    ];

    /* Lista achatada de planos para o Bloco 2 */
    const TODOS_PLANOS = PROJETOS_PESQUISA.flatMap((proj) =>
        proj.planos.map((plano) => ({
            ...plano,
            alunos: Array.isArray(plano.alunos) ? plano.alunos : (plano.aluno ? [plano.aluno] : []),
            projetoCodigo: proj.codigo,
            projetoTitulo: proj.tituloTexto
        }))
    );

    /* ---------- Utilidades ---------- */
    const normalizeText = (str) =>
        String(str || "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase();

    const stripHtml = (html) => {
        const div = document.createElement("div");
        div.innerHTML = html;
        return div.textContent || div.innerText || "";
    };

    const getStatusBadgeClass = (status) => {
        const s = normalizeText(status);
        if (s.includes("andamento")) return "pesq-badge--exec";
        if (s.includes("finalizado")) return "pesq-badge--fin";
        if (s.includes("expirado")) return "pesq-badge--exp";
        return "pesq-badge--fin";
    };

    const getProjectStatusClass = (statusVisual) => {
        if (statusVisual === "exec") return "pesq-badge--exec";
        if (statusVisual === "renov") return "pesq-badge--renov";
        if (statusVisual === "hist") return "pesq-badge--hist";
        return "pesq-badge--fin";
    };

    const renderStudentsHtml = (alunos) => {
        if (!Array.isArray(alunos) || !alunos.length) {
            return `
                <div class="pesq-plan-students pesq-plan-students--empty">
                    <i class="ri-user-line"></i>
                    <span>Discente não informado</span>
                </div>
            `;
        }

        const items = alunos
            .map((nome) => {
                const candidates = getStudentPhotos(nome);
                const photoSrc = candidates[0] || "";
                const fallbackSrc = candidates[1] || "";
                const initials = getInitials(nome);
                const onErrorAttr = fallbackSrc
                    ? `if (!this.dataset.triedPos) { this.dataset.triedPos = '1'; this.src = '${fallbackSrc}'; } else { this.style.display = 'none'; this.parentElement.classList.add('is-fallback'); }`
                    : `this.style.display = 'none'; this.parentElement.classList.add('is-fallback');`;

                return `
                    <div class="pesq-student-chip">
                        <span class="pesq-student-avatar" data-initials="${initials}">
                            <img
                                src="${photoSrc}"
                                alt="Foto de ${nome}"
                                loading="lazy"
                                onerror="${onErrorAttr}"
                            >
                            <span class="pesq-student-initials">${initials}</span>
                        </span>
                        <span class="pesq-student-name">${nome}</span>
                    </div>
                `;
            })
            .join("");

        return `<div class="pesq-plan-students">${items}</div>`;
    };

    /* ---------- Estado dos filtros e paginação ---------- */
    const getEffectivePageSize = (chosenSize, desktopDefault) => {
        if (isMobileViewport()) return 1;
        if (chosenSize === "todos") return Infinity;
        return Number(chosenSize) || desktopDefault;
    };

    const buildPageSequence = (currentPage, totalPages) => {
        if (totalPages <= 10) {
            return Array.from({ length: totalPages }, (_, i) => i + 1);
        }
        const pages = new Set([1, totalPages, currentPage - 1, currentPage, currentPage + 1]);
        for (let p = 1; p <= Math.min(3, totalPages); p++) pages.add(p);
        const sorted = Array.from(pages)
            .filter((p) => p >= 1 && p <= totalPages)
            .sort((a, b) => a - b);

        const result = [];
        for (let i = 0; i < sorted.length; i++) {
            if (i > 0 && sorted[i] - sorted[i - 1] > 1) {
                result.push("...");
            }
            result.push(sorted[i]);
        }
        return result;
    };

    const state = {
        projStatus: "todos",
        projTipo: "todos",
        projLinha: "todas",
        projSearch: "",
        projPageSize: isMobileViewport() ? 1 : DEFAULT_PROJ_PER_PAGE,
        projUserSelectedSize: false,
        projPage: 1,

        planStatus: "todos",
        planProjeto: "todos",
        planSearch: "",
        planPageSize: isMobileViewport() ? 1 : DEFAULT_PLAN_PER_PAGE,
        planUserSelectedSize: false,
        planPage: 1,

        currentProjectCode: null,
        currentTab: "visao-geral",
        lastFocused: null
    };

    /* ---------- Inicialização quando DOM estiver pronto ---------- */
    document.addEventListener("DOMContentLoaded", () => {
        const dom = {
            statTotalProj: document.getElementById("stat-total-projetos"),
            statTotalArtigos: document.getElementById("stat-total-artigos"),
            statTotalPlanos: document.getElementById("stat-total-planos"),

            projStatusBtns: document.querySelectorAll("#proj-status-filters .pesq-filter-btn"),
            projSearch: document.getElementById("proj-search"),
            projTipo: document.getElementById("proj-tipo-filter"),
            projLinha: document.getElementById("proj-linha-filter"),
            projReset: document.getElementById("proj-reset-btn"),
            projEmptyReset: document.getElementById("proj-empty-reset"),
            projCount: document.getElementById("proj-results-count"),
            projGrid: document.getElementById("pesq-projects-grid"),
            projPagination: document.getElementById("proj-pagination"),
            projEmpty: document.getElementById("proj-empty"),

            planStatusBtns: document.querySelectorAll("#plan-status-filters .pesq-filter-btn"),
            planSearch: document.getElementById("plan-search"),
            planProjeto: document.getElementById("plan-project-filter"),
            planReset: document.getElementById("plan-reset-btn"),
            planEmptyReset: document.getElementById("plan-empty-reset"),
            planCount: document.getElementById("plan-results-count"),
            planGrid: document.getElementById("pesq-workplans-grid"),
            planPagination: document.getElementById("plan-pagination"),
            planEmpty: document.getElementById("plan-empty"),

            modalOverlay: document.getElementById("pesq-modal-overlay"),
            modal: document.getElementById("pesq-modal"),
            modalBadges: document.getElementById("pesq-modal-badges"),
            modalTitle: document.getElementById("pesq-modal-title"),
            modalSub: document.getElementById("pesq-modal-sub"),
            modalBody: document.getElementById("pesq-modal-body"),
            modalClose: document.getElementById("pesq-modal-close"),
            modalCloseFooter: document.getElementById("pesq-modal-close-footer"),
            modalCopyBtn: document.getElementById("pesq-copy-link-btn"),
            modalTabBtns: document.querySelectorAll("#pesq-modal-tabs .pesq-tab-btn"),
            tabCountEquipe: document.getElementById("tab-count-equipe"),
            tabCountPlanos: document.getElementById("tab-count-planos"),
            tabCountRefs: document.getElementById("tab-count-refs")
        };

        /* Evita erro em páginas sem a grade de projetos/planos (ex.: contato.html) */
        if (!dom.projGrid || !dom.planGrid) return;

        /* KPIs dinâmicos */
        if (dom.statTotalProj) dom.statTotalProj.textContent = PROJETOS_PESQUISA.length;
        if (dom.statTotalPlanos) dom.statTotalPlanos.textContent = TODOS_PLANOS.length;

        /* Preencher dropdown de Linhas de Pesquisa */
        if (dom.projLinha) {
            const linhasUnicas = Array.from(new Set(PROJETOS_PESQUISA.map((p) => p.linha)));
            linhasUnicas.forEach((linha) => {
                const opt = document.createElement("option");
                opt.value = linha;
                opt.textContent = linha;
                dom.projLinha.appendChild(opt);
            });
        }

        /* Atualizar contadores nos botões de filtro dos projetos */
        if (dom.projStatusBtns.length) {
            dom.projStatusBtns.forEach((btn) => {
                const st = btn.dataset.status;
                const total =
                    st === "todos"
                        ? PROJETOS_PESQUISA.length
                        : PROJETOS_PESQUISA.filter((p) => p.statusVisual === st).length;
                btn.textContent = `${btn.textContent} (${total})`;
            });
        }

        /* Preencher dropdown de Projetos no Bloco 2 */
        if (dom.planProjeto) {
            const projetosComPlanos = PROJETOS_PESQUISA.filter((p) => p.planos.length > 0);
            projetosComPlanos.forEach((proj) => {
                const opt = document.createElement("option");
                opt.value = proj.codigo;
                opt.textContent = `${proj.codigo} (${proj.planos.length})`;
                dom.planProjeto.appendChild(opt);
            });
        }

        /* Atualizar contadores nos botões de filtro dos planos */
        dom.planStatusBtns.forEach((btn) => {
            const st = btn.dataset.status;
            const total =
                st === "todos"
                    ? TODOS_PLANOS.length
                    : TODOS_PLANOS.filter((pl) => pl.situacao === st).length;
            btn.textContent = `${btn.textContent} (${total})`;
        });

        /* Controle genérico de barra de paginação */
        const renderPaginationBar = ({
            container,
            totalItems,
            pageSize,
            currentPage,
            sizeOptions,
            activeSizeValue,
            onPageChange,
            onSizeChange
        }) => {
            if (!container) return;
            if (totalItems === 0) {
                container.innerHTML = "";
                container.hidden = true;
                return;
            }
            container.hidden = false;

            const effectiveSize = getEffectivePageSize(pageSize, DEFAULT_PROJ_PER_PAGE);
            const totalPages = Number.isFinite(effectiveSize)
                ? Math.max(1, Math.ceil(totalItems / effectiveSize))
                : 1;
            const safePage = Math.min(Math.max(1, currentPage), totalPages);

            const sizeButtonsHtml = sizeOptions
                .map((opt) => {
                    const isActive = String(activeSizeValue) === String(opt);
                    const label = opt === "todos" ? "Todos" : String(opt);
                    return `<button type="button" class="pesq-size-btn ${isActive ? "active" : ""}" data-page-size="${opt}">${label}</button>`;
                })
                .join("");

            const pageSeq = buildPageSequence(safePage, totalPages);
            const pageButtonsHtml = pageSeq
                .map((item) => {
                    if (item === "...") {
                        return `<span class="pesq-page-ellipsis" aria-hidden="true">...</span>`;
                    }
                    const isCurrent = item === safePage;
                    return `<button type="button" class="pesq-page-btn ${isCurrent ? "active" : ""}" data-page="${item}" aria-current="${isCurrent ? "page" : "false"}">${item}</button>`;
                })
                .join("");

            container.innerHTML = `
                <div class="pesq-size-control">
                    <span class="pesq-pagination-label">Exibir por seção:</span>
                    <div class="pesq-size-group" role="group" aria-label="Quantidade de itens por página">
                        ${sizeButtonsHtml}
                    </div>
                </div>
                <nav class="pesq-page-nav" aria-label="Seções de resultados">
                    <button type="button" class="pesq-page-arrow" data-page="${safePage - 1}" ${safePage <= 1 ? "disabled" : ""} aria-label="Seção anterior">
                        <i class="ri-arrow-left-s-line"></i>
                    </button>
                    <div class="pesq-page-list">
                        ${pageButtonsHtml}
                    </div>
                    <button type="button" class="pesq-page-arrow" data-page="${safePage + 1}" ${safePage >= totalPages ? "disabled" : ""} aria-label="Próxima seção">
                        <i class="ri-arrow-right-s-line"></i>
                    </button>
                </nav>
            `;

            container.querySelectorAll("[data-page-size]").forEach((btn) => {
                btn.addEventListener("click", () => {
                    onSizeChange(btn.dataset.pageSize);
                });
            });

            container.querySelectorAll("[data-page]").forEach((btn) => {
                btn.addEventListener("click", () => {
                    if (btn.disabled) return;
                    const nextPage = Number(btn.dataset.page);
                    if (!Number.isNaN(nextPage)) {
                        onPageChange(nextPage);
                    }
                });
            });
        };

        /* ---------- Renderização: Bloco 1 (Projetos) ---------- */
        const renderProjects = (scrollToTop = false) => {
            const q = normalizeText(state.projSearch.trim());
            const filtered = PROJETOS_PESQUISA.filter((proj) => {
                if (state.projStatus !== "todos" && proj.statusVisual !== state.projStatus) {
                    return false;
                }
                if (state.projTipo !== "todos" && proj.tipo !== state.projTipo) {
                    return false;
                }
                if (state.projLinha !== "todas" && proj.linha !== state.projLinha) {
                    return false;
                }
                if (q) {
                    const haystack = normalizeText(
                        [
                            proj.codigo,
                            proj.tituloTexto,
                            proj.linha,
                            proj.tipo,
                            proj.situacaoSigaa,
                            proj.palavrasChave.join(" "),
                            stripHtml(proj.resumoHtml),
                            proj.equipe.map((m) => m.nome).join(" ")
                        ].join(" ")
                    );
                    if (!haystack.includes(q)) return false;
                }
                return true;
            });

            const effectiveSize = getEffectivePageSize(state.projPageSize, DEFAULT_PROJ_PER_PAGE);
            const totalPages = Number.isFinite(effectiveSize)
                ? Math.max(1, Math.ceil(filtered.length / effectiveSize))
                : 1;
            if (state.projPage > totalPages) state.projPage = totalPages;
            if (state.projPage < 1) state.projPage = 1;

            const startIdx = Number.isFinite(effectiveSize)
                ? (state.projPage - 1) * effectiveSize
                : 0;
            const visibleItems = Number.isFinite(effectiveSize)
                ? filtered.slice(startIdx, startIdx + effectiveSize)
                : filtered;

            if (!filtered.length) {
                dom.projCount.textContent = `Exibindo 0 de ${PROJETOS_PESQUISA.length} projeto(s).`;
            } else {
                const endIdx = startIdx + visibleItems.length;
                dom.projCount.textContent = `Exibindo ${startIdx + 1}–${endIdx} de ${filtered.length} filtrado(s) (${PROJETOS_PESQUISA.length} no total) · Seção ${state.projPage} de ${totalPages}.`;
            }

            dom.projGrid.innerHTML = "";
            dom.projEmpty.hidden = filtered.length > 0;

            visibleItems.forEach((proj) => {
                const card = document.createElement("article");
                card.className = "pesq-card";

                const tagsHtml = proj.palavrasChave
                    .slice(0, 4)
                    .map((kw) => `<span class="pesq-tag">${kw}</span>`)
                    .join("");

                const coord =
                    proj.equipe.find((m) => m.funcao.toLowerCase().startsWith("coordenador(a)"))?.nome ||
                    "Prof. Dr. João Maria Gomes Alencar de Souza";

                card.innerHTML = `
                    <div class="pesq-badges">
                        <span class="pesq-badge pesq-badge--code">${proj.codigo}</span>
                        <span class="pesq-badge ${getProjectStatusClass(proj.statusVisual)}">${proj.statusLabel}</span>
                        <span class="pesq-badge ${proj.tipo === "INTERNO" ? "pesq-badge--interno" : "pesq-badge--externo"}">${proj.tipo}</span>
                    </div>
                    <h4 class="pesq-card-title">${proj.tituloHtml}</h4>
                    <div class="pesq-card-meta">
                        <span><i class="ri-calendar-line"></i> ${proj.periodo}</span>
                        <span><i class="ri-user-star-line"></i> Coord.: ${coord}</span>
                        <span><i class="ri-git-branch-line"></i> ${proj.linha}</span>
                    </div>
                    <p class="pesq-card-summary">${proj.resumoHtml}</p>
                    <div class="pesq-tags">${tagsHtml}</div>
                    <div class="pesq-card-footer">
                        <div class="pesq-card-counts">
                            <span title="Membros registrados"><i class="ri-team-line"></i> ${proj.equipe.length || "—"}</span>
                            <span title="Planos de trabalho vinculados"><i class="ri-file-list-3-line"></i> ${proj.planos.length}</span>
                        </div>
                        <button type="button" class="pesq-btn-primary" data-open-project="${proj.codigo}">
                            <i class="ri-eye-line"></i> Ver detalhes
                        </button>
                    </div>
                `;
                dom.projGrid.appendChild(card);
            });

            renderPaginationBar({
                container: dom.projPagination,
                totalItems: filtered.length,
                pageSize: state.projPageSize,
                currentPage: state.projPage,
                sizeOptions: PROJ_PAGE_SIZE_OPTIONS,
                activeSizeValue: isMobileViewport() && !state.projUserSelectedSize ? 1 : state.projPageSize,
                onSizeChange: (val) => {
                    state.projUserSelectedSize = true;
                    state.projPageSize = val === "todos" ? "todos" : Number(val);
                    state.projPage = 1;
                    renderProjects(true);
                },
                onPageChange: (page) => {
                    state.projPage = page;
                    renderProjects(true);
                }
            });

            if (scrollToTop) {
                dom.projGrid.scrollIntoView({ behavior: "smooth", block: "nearest" });
            }
        };

        /* ---------- Renderização: Bloco 2 (Planos de Trabalho) ---------- */
        const renderWorkplans = (scrollToTop = false) => {
            const q = normalizeText(state.planSearch.trim());
            const filtered = TODOS_PLANOS.filter((plano) => {
                if (state.planStatus !== "todos" && plano.situacao !== state.planStatus) {
                    return false;
                }
                if (state.planProjeto !== "todos" && plano.projetoCodigo !== state.planProjeto) {
                    return false;
                }
                if (q) {
                    const haystack = normalizeText(
                        [
                            stripHtml(plano.tituloHtml),
                            (plano.alunos || []).join(" "),
                            plano.projetoCodigo,
                            plano.situacao,
                            plano.bolsa
                        ].join(" ")
                    );
                    if (!haystack.includes(q)) return false;
                }
                return true;
            });

            const effectiveSize = getEffectivePageSize(state.planPageSize, DEFAULT_PLAN_PER_PAGE);
            const totalPages = Number.isFinite(effectiveSize)
                ? Math.max(1, Math.ceil(filtered.length / effectiveSize))
                : 1;
            if (state.planPage > totalPages) state.planPage = totalPages;
            if (state.planPage < 1) state.planPage = 1;

            const startIdx = Number.isFinite(effectiveSize)
                ? (state.planPage - 1) * effectiveSize
                : 0;
            const visibleItems = Number.isFinite(effectiveSize)
                ? filtered.slice(startIdx, startIdx + effectiveSize)
                : filtered;

            if (!filtered.length) {
                dom.planCount.textContent = `Exibindo 0 de ${TODOS_PLANOS.length} plano(s) de trabalho.`;
            } else {
                const endIdx = startIdx + visibleItems.length;
                dom.planCount.textContent = `Exibindo ${startIdx + 1}–${endIdx} de ${filtered.length} filtrado(s) (${TODOS_PLANOS.length} no total) · Seção ${state.planPage} de ${totalPages}.`;
            }

            dom.planGrid.innerHTML = "";
            dom.planEmpty.hidden = filtered.length > 0;

            visibleItems.forEach((plano) => {
                const card = document.createElement("article");
                card.className = "pesq-plan-card";
                card.innerHTML = `
                    <div class="pesq-badges">
                        <span class="pesq-badge ${getStatusBadgeClass(plano.situacao)}">${plano.situacao}</span>
                        <span class="pesq-badge pesq-badge--code">${plano.projetoCodigo}</span>
                    </div>
                    <p class="pesq-plan-title">${plano.tituloHtml}</p>
                    ${renderStudentsHtml(plano.alunos)}
                    <div class="pesq-plan-footer">
                        <span class="pesq-plan-type"><i class="ri-award-line"></i> ${plano.bolsa}</span>
                        <button type="button" class="pesq-link-btn" data-open-project="${plano.projetoCodigo}" data-open-tab="planos">
                            Ver projeto vinculado <i class="ri-arrow-right-up-line"></i>
                        </button>
                    </div>
                `;
                dom.planGrid.appendChild(card);
            });

            renderPaginationBar({
                container: dom.planPagination,
                totalItems: filtered.length,
                pageSize: state.planPageSize,
                currentPage: state.planPage,
                sizeOptions: PLAN_PAGE_SIZE_OPTIONS,
                activeSizeValue: isMobileViewport() && !state.planUserSelectedSize ? 1 : state.planPageSize,
                onSizeChange: (val) => {
                    state.planUserSelectedSize = true;
                    state.planPageSize = val === "todos" ? "todos" : Number(val);
                    state.planPage = 1;
                    renderWorkplans(true);
                },
                onPageChange: (page) => {
                    state.planPage = page;
                    renderWorkplans(true);
                }
            });

            if (scrollToTop) {
                dom.planGrid.scrollIntoView({ behavior: "smooth", block: "nearest" });
            }
        };

        /* ---------- Modal ---------- */
        const renderModalContent = (proj, tab) => {
            dom.modalTabBtns.forEach((btn) => {
                const isActive = btn.dataset.tab === tab;
                btn.classList.toggle("active", isActive);
                btn.setAttribute("aria-selected", String(isActive));
            });

            const noteHtml = proj.notaHtml
                ? `<div class="pesq-note-box"><i class="ri-information-line"></i><div>${proj.notaHtml}</div></div>`
                : "";

            if (tab === "visao-geral") {
                const kwHtml = proj.palavrasChave
                    .map((kw) => `<span class="pesq-tag">${kw}</span>`)
                    .join("");

                dom.modalBody.innerHTML = `
                    ${noteHtml}
                    <div class="pesq-info-grid">
                        <div class="pesq-info-item">
                            <span class="pesq-info-label">Código / Natureza</span>
                            <span class="pesq-info-value">${proj.codigo} · ${proj.natureza} (${proj.subtipo})</span>
                        </div>
                        <div class="pesq-info-item">
                            <span class="pesq-info-label">Situação no SIGAA</span>
                            <span class="pesq-info-value">${proj.situacaoSigaa}</span>
                        </div>
                        <div class="pesq-info-item">
                            <span class="pesq-info-label">Período / Vigência</span>
                            <span class="pesq-info-value">${proj.periodo}</span>
                        </div>
                        <div class="pesq-info-item">
                            <span class="pesq-info-label">Tipo de Pesquisa</span>
                            <span class="pesq-info-value">${proj.tipoPesquisa}</span>
                        </div>
                        <div class="pesq-info-item">
                            <span class="pesq-info-label">Edital / Cota</span>
                            <span class="pesq-info-value">${proj.edital} · ${proj.cota}</span>
                        </div>
                        <div class="pesq-info-item">
                            <span class="pesq-info-label">Processo Associado</span>
                            <span class="pesq-info-value">${proj.processo}</span>
                        </div>
                        <div class="pesq-info-item">
                            <span class="pesq-info-label">Área de Conhecimento</span>
                            <span class="pesq-info-value">${proj.area}</span>
                        </div>
                        <div class="pesq-info-item">
                            <span class="pesq-info-label">Contato do Projeto</span>
                            <span class="pesq-info-value"><a href="mailto:${proj.email}">${proj.email}</a></span>
                        </div>
                        <div class="pesq-info-item">
                            <span class="pesq-info-label">Grupo de Pesquisa</span>
                            <span class="pesq-info-value">${proj.grupo}</span>
                        </div>
                        <div class="pesq-info-item">
                            <span class="pesq-info-label">Linha de Pesquisa</span>
                            <span class="pesq-info-value">${proj.linha}</span>
                        </div>
                    </div>

                    <div class="pesq-modal-block">
                        <h4><i class="ri-file-text-line"></i> Resumo</h4>
                        <p>${proj.resumoHtml}</p>
                    </div>

                    <div class="pesq-modal-block">
                        <h4><i class="ri-lightbulb-line"></i> Contextualização e Justificativa</h4>
                        ${proj.justificativaHtml}
                    </div>

                    <div class="pesq-modal-block">
                        <h4><i class="ri-price-tag-3-line"></i> Palavras-chave</h4>
                        <div class="pesq-tags">${kwHtml}</div>
                    </div>
                `;
            } else if (tab === "objetivos-metodo") {
                const espList = proj.objetivosEspecificosHtml
                    .map((item) => `<li>${item}</li>`)
                    .join("");
                const metList = proj.metodoHtml.map((item) => `<li>${item}</li>`).join("");

                const probBlock = proj.problemasPesquisaHtml?.length
                    ? `<div class="pesq-modal-block">
                        <h4><i class="ri-question-line"></i> Problemas de Pesquisa</h4>
                        <ul class="pesq-modal-list">${proj.problemasPesquisaHtml.map((q) => `<li>${q}</li>`).join("")}</ul>
                       </div>`
                    : "";

                const resBlock = proj.resultadosEsperadosHtml?.length
                    ? `<div class="pesq-modal-block">
                        <h4><i class="ri-checkbox-circle-line"></i> Resultados Esperados</h4>
                        <ul class="pesq-modal-list">${proj.resultadosEsperadosHtml.map((r) => `<li>${r}</li>`).join("")}</ul>
                       </div>`
                    : "";

                dom.modalBody.innerHTML = `
                    ${noteHtml}
                    <div class="pesq-modal-block">
                        <h4><i class="ri-focus-2-line"></i> Objetivo Geral</h4>
                        <p>${proj.objetivoGeralHtml}</p>
                    </div>
                    <div class="pesq-modal-block">
                        <h4><i class="ri-list-check-2"></i> Objetivos Específicos</h4>
                        <ul class="pesq-modal-list">${espList}</ul>
                    </div>
                    ${probBlock}
                    <div class="pesq-modal-block">
                        <h4><i class="ri-flask-line"></i> Método Científico (síntese)</h4>
                        <ul class="pesq-modal-list">${metList}</ul>
                    </div>
                    ${resBlock}
                `;
            } else if (tab === "equipe") {
                if (!proj.equipe.length) {
                    dom.modalBody.innerHTML = `
                        ${noteHtml}
                        <p>A relação completa de membros deste projeto ainda não consta no arquivo importado.</p>
                    `;
                } else {
                    const rows = proj.equipe
                        .map(
                            (m) => `
                            <tr>
                                <td>${m.nome}</td>
                                <td>${m.categoria}</td>
                                <td>${m.funcao}</td>
                                <td>${m.ch}</td>
                            </tr>`
                        )
                        .join("");

                    dom.modalBody.innerHTML = `
                        <div class="pesq-table-wrap">
                            <table class="pesq-table">
                                <thead>
                                    <tr>
                                        <th>Nome</th>
                                        <th>Categoria</th>
                                        <th>Função</th>
                                        <th>CH Dedicada</th>
                                    </tr>
                                </thead>
                                <tbody>${rows}</tbody>
                            </table>
                        </div>
                    `;
                }
            } else if (tab === "planos") {
                if (!proj.planos.length) {
                    dom.modalBody.innerHTML = `
                        ${noteHtml}
                        <p>Não há planos de trabalho de iniciação científica cadastrados para este projeto neste registro.</p>
                    `;
                } else {
                    const items = proj.planos
                        .map(
                            (pl) => `
                            <div class="pesq-modal-plan-item">
                                <div class="pesq-badges">
                                    <span class="pesq-badge ${getStatusBadgeClass(pl.situacao)}">${pl.situacao}</span>
                                    <span class="pesq-badge pesq-badge--fin">${pl.bolsa}</span>
                                </div>
                                <p>${pl.tituloHtml}</p>
                                ${renderStudentsHtml(pl.alunos)}
                            </div>`
                        )
                        .join("");

                    dom.modalBody.innerHTML = `<div class="pesq-modal-plans">${items}</div>`;
                }
            } else if (tab === "referencias") {
                if (!proj.referencias.length) {
                    dom.modalBody.innerHTML = `
                        ${noteHtml}
                        <p>Referências bibliográficas não disponíveis no trecho importado deste projeto.</p>
                    `;
                } else {
                    const items = proj.referencias.map((r) => `<li>${r}</li>`).join("");
                    dom.modalBody.innerHTML = `
                        <div class="pesq-modal-block">
                            <h4><i class="ri-book-2-line"></i> Referências principais</h4>
                            <ol class="pesq-refs-list">${items}</ol>
                        </div>
                    `;
                }
            }

            dom.modalBody.scrollTop = 0;
        };

        const updateUrlParam = (code) => {
            try {
                const url = new URL(window.location.href);
                if (code) {
                    url.searchParams.set("projeto", code);
                } else {
                    url.searchParams.delete("projeto");
                }
                window.history.replaceState({}, "", url.toString());
            } catch (_) {
                /* Ignora em ambientes locais file:// restritos */
            }
        };

        const openModal = (code, initialTab = "visao-geral") => {
            const proj = PROJETOS_PESQUISA.find((p) => p.codigo === code);
            if (!proj) return;

            state.lastFocused = document.activeElement;
            state.currentProjectCode = code;
            state.currentTab = initialTab;

            dom.modalBadges.innerHTML = `
                <span class="pesq-badge pesq-badge--code">${proj.codigo}</span>
                <span class="pesq-badge ${getProjectStatusClass(proj.statusVisual)}">${proj.statusLabel}</span>
                <span class="pesq-badge ${proj.tipo === "INTERNO" ? "pesq-badge--interno" : "pesq-badge--externo"}">${proj.tipo}</span>
            `;
            dom.modalTitle.innerHTML = proj.tituloHtml;
            dom.modalSub.textContent = `${proj.unidade} · ${proj.periodo}`;

            dom.tabCountEquipe.textContent = proj.equipe.length;
            dom.tabCountPlanos.textContent = proj.planos.length;
            dom.tabCountRefs.textContent = proj.referencias.length;

            renderModalContent(proj, initialTab);

            dom.modalOverlay.hidden = false;
            document.body.classList.add("pesq-modal-open");
            updateUrlParam(code);

            setTimeout(() => dom.modalClose.focus(), 20);
        };

        const closeModal = () => {
            if (dom.modalOverlay.hidden) return;
            dom.modalOverlay.hidden = true;
            document.body.classList.remove("pesq-modal-open");
            state.currentProjectCode = null;
            updateUrlParam(null);

            if (state.lastFocused && typeof state.lastFocused.focus === "function") {
                state.lastFocused.focus();
            }
        };

        /* ---------- Eventos ---------- */
        dom.projStatusBtns.forEach((btn) => {
            btn.addEventListener("click", () => {
                dom.projStatusBtns.forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");
                state.projStatus = btn.dataset.status;
                state.projPage = 1;
                renderProjects();
            });
        });

        if (dom.projSearch) {
            dom.projSearch.addEventListener("input", (e) => {
                state.projSearch = e.target.value;
                state.projPage = 1;
                renderProjects();
            });
        }

        if (dom.projTipo) {
            dom.projTipo.addEventListener("change", (e) => {
                state.projTipo = e.target.value;
                state.projPage = 1;
                renderProjects();
            });
        }

        if (dom.projLinha) {
            dom.projLinha.addEventListener("change", (e) => {
                state.projLinha = e.target.value;
                state.projPage = 1;
                renderProjects();
            });
        }

        const resetProjects = () => {
            state.projStatus = "todos";
            state.projTipo = "todos";
            state.projLinha = "todas";
            state.projSearch = "";
            state.projPage = 1;
            if (dom.projSearch) dom.projSearch.value = "";
            if (dom.projTipo) dom.projTipo.value = "todos";
            if (dom.projLinha) dom.projLinha.value = "todas";
            dom.projStatusBtns.forEach((b) =>
                b.classList.toggle("active", b.dataset.status === "todos")
            );
            renderProjects();
        };

        if (dom.projReset) dom.projReset.addEventListener("click", resetProjects);
        if (dom.projEmptyReset) dom.projEmptyReset.addEventListener("click", resetProjects);

        /* Filtros Bloco 2 */
        dom.planStatusBtns.forEach((btn) => {
            btn.addEventListener("click", () => {
                dom.planStatusBtns.forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");
                state.planStatus = btn.dataset.status;
                state.planPage = 1;
                renderWorkplans();
            });
        });

        if (dom.planSearch) {
            dom.planSearch.addEventListener("input", (e) => {
                state.planSearch = e.target.value;
                state.planPage = 1;
                renderWorkplans();
            });
        }

        if (dom.planProjeto) {
            dom.planProjeto.addEventListener("change", (e) => {
                state.planProjeto = e.target.value;
                state.planPage = 1;
                renderWorkplans();
            });
        }

        const resetWorkplans = () => {
            state.planStatus = "todos";
            state.planProjeto = "todos";
            state.planSearch = "";
            state.planPage = 1;
            if (dom.planSearch) dom.planSearch.value = "";
            if (dom.planProjeto) dom.planProjeto.value = "todos";
            dom.planStatusBtns.forEach((b) =>
                b.classList.toggle("active", b.dataset.status === "todos")
            );
            renderWorkplans();
        };

        if (dom.planReset) dom.planReset.addEventListener("click", resetWorkplans);
        if (dom.planEmptyReset) dom.planEmptyReset.addEventListener("click", resetWorkplans);

        /* Reajusta ao alternar entre celular e computador */
        let wasMobile = isMobileViewport();
        window.addEventListener("resize", () => {
            const nowMobile = isMobileViewport();
            if (nowMobile !== wasMobile) {
                wasMobile = nowMobile;
                if (nowMobile) {
                    state.projPageSize = 1;
                    state.planPageSize = 1;
                    state.projUserSelectedSize = false;
                    state.planUserSelectedSize = false;
                } else {
                    if (!state.projUserSelectedSize) state.projPageSize = DEFAULT_PROJ_PER_PAGE;
                    if (!state.planUserSelectedSize) state.planPageSize = DEFAULT_PLAN_PER_PAGE;
                }
                state.projPage = 1;
                state.planPage = 1;
                renderProjects();
                renderWorkplans();
            }
        });

        /* Delegação para abrir o modal em ambos os blocos */
        document.addEventListener("click", (e) => {
            const trigger = e.target.closest("[data-open-project]");
            if (trigger) {
                openModal(trigger.dataset.openProject, trigger.dataset.openTab || "visao-geral");
            }
        });

        /* Abas do modal */
        dom.modalTabBtns.forEach((btn) => {
            btn.addEventListener("click", () => {
                const proj = PROJETOS_PESQUISA.find((p) => p.codigo === state.currentProjectCode);
                if (!proj) return;
                state.currentTab = btn.dataset.tab;
                renderModalContent(proj, state.currentTab);
            });
        });

        /* Fechamento do modal */
        if (dom.modalClose) dom.modalClose.addEventListener("click", closeModal);
        if (dom.modalCloseFooter) dom.modalCloseFooter.addEventListener("click", closeModal);
        if (dom.modalOverlay) {
            dom.modalOverlay.addEventListener("click", (e) => {
                if (e.target === dom.modalOverlay) closeModal();
            });
        }

        document.addEventListener("keydown", (e) => {
            if (!dom.modalOverlay || dom.modalOverlay.hidden) return;
            if (e.key === "Escape") {
                closeModal();
            } else if (e.key === "Tab") {
                const focusables = dom.modal.querySelectorAll(
                    'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
                );
                if (!focusables.length) return;
                const first = focusables[0];
                const last = focusables[focusables.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        });

        /* Copiar link direto para o projeto */
        if (dom.modalCopyBtn) {
            dom.modalCopyBtn.addEventListener("click", async () => {
                if (!state.currentProjectCode) return;
                const span = dom.modalCopyBtn.querySelector("span");
                const original = span.textContent;
                let shareUrl = window.location.href;
                try {
                    const url = new URL(window.location.href);
                    url.searchParams.set("projeto", state.currentProjectCode);
                    shareUrl = url.toString();
                } catch (_) {
                    /* Fallback mantendo URL atual */
                }

                try {
                    await navigator.clipboard.writeText(shareUrl);
                    span.textContent = "Link copiado!";
                } catch (_) {
                    span.textContent = `Código: ${state.currentProjectCode}`;
                }

                setTimeout(() => {
                    span.textContent = original;
                }, 2200);
            });
        }

        /* Renderização inicial */
        renderProjects();
        renderWorkplans();

        /* Abertura automática se vier via ?projeto=CODIGO */
        try {
            const params = new URLSearchParams(window.location.search);
            const codeFromUrl = params.get("projeto");
            if (codeFromUrl && PROJETOS_PESQUISA.some((p) => p.codigo === codeFromUrl)) {
                openModal(codeFromUrl, "visao-geral");
            }
        } catch (_) {
            /* Sem ação caso o navegador não permita */
        }
    });
})();

document.addEventListener("DOMContentLoaded", () => {
    const themeButton = document.getElementById("theme-button");
    const darkThemeClass = "dark-theme";
    const iconThemeClass = "ri-sun-line";

    const applyTheme = (isDark) => {
        document.body.classList.toggle(darkThemeClass, isDark);
        if (themeButton) {
            themeButton.classList.toggle(iconThemeClass, isDark);
            themeButton.classList.toggle("ri-moon-line", !isDark);
        }
    };

    const savedTheme = localStorage.getItem("labmosca-theme");
    if (savedTheme !== null) {
        applyTheme(savedTheme === "dark");
    }

    if (themeButton) {
        themeButton.addEventListener("click", () => {
            const nextIsDark = !document.body.classList.contains(darkThemeClass);
            applyTheme(nextIsDark);
            localStorage.setItem("labmosca-theme", nextIsDark ? "dark" : "light");
        });
    }

    if (typeof Swiper !== "undefined" && document.querySelector(".hero__swiper")) {
        new Swiper(".hero__swiper", {
            slidesPerView: 1,
            loop: true,
            grabCursor: true,
            navigation: {
                nextEl: ".hero__swiper .swiper-button-next",
                prevEl: ".hero__swiper .swiper-button-prev",
            },
            pagination: {
                el: ".hero__swiper .swiper-pagination",
                clickable: true,
            },
        });
    }
});

/* =========================================================
   PRODUÇÃO CIENTÍFICA + ATUALIZAÇÃO DOS INDICADORES + MODAL
   ========================================================= */
(function () {
    "use strict";

    const ARTIGOS_CIENTIFICOS = [
        {
            id: "art-1",
            ano: 2024,
            categoria: "artigos",
            tipo: "Artigo publicado",
            tituloPt: "Efeito do Hospedeiro na Morfologia de <i>Anastrepha zenildae</i> (2024)",
            tituloOriginal: "Efeito do hospedeiro na morfologia da mosca-das-frutas <i>Anastrepha zenildae</i> (Diptera: Tephritidae) da região semiárida do Rio Grande do Norte",
            autores: "Rafael Pablo Rodrigues Canejo, Frederico Wolfang Gonzales Canejo, Laiane Lane Lucena de Medeiros & João Maria Gomes Alencar de Souza",
            veiculo: "Papéis Avulsos de Zoologia, v. 64, e202464014, 2024",
            linkLabel: "DOI",
            url: "https://doi.org/10.11606/1807-0205/2024.64.014",
            foto: "assets/images/Pesquisa/Artigos/Host_effect.png",
            logo: "assets/images/Pesquisa/Logos/Papeis.png",
            descricao: "Compara medidas corporais e morfometria geométrica de <i>Anastrepha zenildae</i> em goiaba e juá no semiárido do RN, evidenciando diferenças de tamanho, dimorfismo sexual e formato das asas.",
            resumo: "Anastrepha zenildae Zucchi é uma importante praga na região semiárida do Rio Grande do Norte e em outros estados do Brasil, tendo a goiaba como seu principal hospedeiro. Alterações morfológicas induzidas pelo ambiente em moscas-das-frutas adultas podem levar a incompatibilidades de acasalamento entre populações da mesma espécie. Além disso, o isolamento sexual entre essas populações pode ser um dos primeiros passos no processo de especiação, como descrito para outras espécies de moscas tefritídeas. Neste estudo, comparamos diversas medidas corporais por meio de análise de variância e morfometria geométrica para avaliar diferenças morfológicas significativas entre moscas simpátricas de diferentes hospedeiros: goiaba e juá. Observamos diferenças significativas no tamanho corporal de ambos os sexos das moscas provenientes dos diferentes hospedeiros, sendo as moscas da goiaba maiores. Também foram detectados diferentes graus de dimorfismo sexual de tamanho entre as moscas de cada fruta. As moscas de diferentes frutas também apresentaram formatos de asas distintos, embora o padrão de dimorfismo sexual de forma tenha permanecido o mesmo para ambas as frutas. Esses resultados demonstram a influência dos frutos hospedeiros na morfologia da mosca-das-frutas adulta, um fenômeno que deve ser considerado na implementação de programas de controle de pragas, como a Técnica do Inseto Estéril (TIE). Estudos adicionais são necessários para explorar a preferência de acasalamento e a estrutura genética entre essas populações.",
            palavrasChave: [
                "Moscas-das-frutas",
                "Goiaba",
                "Jua",
                "Semiárido",
                "Morfometria Geométrica"
            ]
        },
        {
            id: "art-2",
            ano: 2023,
            categoria: "artigos",
            tipo: "Artigo publicado",
            tituloPt: "Novos Registros de Plantas Hospedeiras Nativas no Nordeste (2023)",
            tituloOriginal: "New native host plant records for frugivorous flies (Diptera: Tephritidae, Lonchaeidae) in Northeastern Brazil",
            autores: "Frederico W. G. Canejo, Rafael P. R. Canejo, Anamaria Dal Molin & João M. G. A. Souza",
            veiculo: "Entomological Communications, v. 5, p. ec05040, 2023",
            linkLabel: "DOI",
            url: "https://doi.org/10.37486/2675-1305.ec05040",
            foto: "assets/images/Pesquisa/Artigos/New_native.png",
            logo: "assets/images/Pesquisa/Logos/Entomological.png",
            descricao: "Registra pela primeira vez <i>Anastrepha fraterculus</i>, <i>Anastrepha sororcula</i>, <i>Ceratitis capitata</i> e <i>Neosilba pendula</i> em <i>Campomanesia dichotoma</i> e <i>C. ilhoensis</i>, além de <i>Aganaspis pelleranoi</i> no RN.",
            resumo: "The fruit flies Anastrepha fraterculus (Wiedemann, 1830), Anastrepha sororcula Zucchi, 1979, Ceratitis capitata (Wiedemann, 1824) (Diptera: Tephritidae) and Neosilba pendula (Bezzi, 1989) (Diptera: Lonchaeidae) are recorded for the first time emerging from Campomanesia dichotoma (O.Berg) Mattos and Campomanesia ilhoensis Mattos (Myrtaceae), two native species occurring in fragments of Atlantic Forest over dunes, in the northernmost limit of this biome in the state of Rio Grande do Norte, Brazil. The flies emerged from fruit samples obtained at the conservation area at Parque Estadual Dunas do Natal. The parasitoids that emerged from the puparia were also recorded, with Aganaspis pelleranoi (Brèthes) being recorded for the first time for the state. These records are of importance for monitoring and further understanding of the cycles on alternative hosts especially where these species are considered agricultural pests.",
            palavrasChave: [
                "Anastrepha fraterculus",
                "Anastrepha sororcula",
                "Ceratitis capitata",
                "Neosilba pendula",
                "Myrtaceae"
            ]
        },
        {
            id: "art-3",
            ano: 2022,
            categoria: "artigos",
            tipo: "Artigo publicado",
            tituloPt: "Dimorfismo Sexual e Morfometria Alar no Complexo <i>Anastrepha fraterculus</i> (2022)",
            tituloOriginal: "Sexual dimorphism and morphological variation in the wings of two morphotypes of <i>Anastrepha fraterculus</i> species complex (Diptera: Tephritidae) and their reciprocal hybrids using geometrics morphometrics",
            autores: "João Maria Gomes Alencar de Souza, Paulo Augusto Lima-Filho, Lucia Maria de Almeida & Wagner Franco Molina",
            veiculo: "Biota Amazônia, v. 12, n. 1, p. 26–30, 2022",
            linkLabel: "DOI",
            url: "http://dx.doi.org/10.18561/2179-5746/biotaamazonia.v12n1pxx-xx",
            foto: "assets/images/Pesquisa/Artigos/Sexual_dimorphism.png",
            logo: "assets/images/Pesquisa/Logos/Biota.png",
            descricao: "Analisa 13 pontos de referência alares em <i>Anastrepha</i> sp. 1 aff. <i>fraterculus</i>, <i>A.</i> sp. 2 aff. <i>fraterculus</i> e híbridos recíprocos, revelando dimorfismo sexual e padrões intermediários.",
            resumo: "Tephritiae, comumente conhecidos como moscas-da-fruta, exibem alta diversidade de espécies, incluindo várias espécies de pragas e complexos de espécies. Seu padrão de asas está associado a uma complexa especialização ecológica e seleção sexual, constituindo um modelo adequado para estudos biológicos e evolutivos. Aqui, analisamos a diferença morfológica na forma da asa da espécie críptica Anastrepha sp. 1 aff. fraterculus e Anastrepha sp. 2 aff. fraterculus e seus híbridos recíprocos usando morfometria geométrica. Análises de padrões de forma de asa usando 13 pontos de referência revelaram diferenças morfométricas interespecíficas e entre sexos significativas, indicando dimorfismo sexual marcado e padrões particulares. Os híbridos recíprocos exibiram padrões intermediários de forma da asa. Os diferentes perfis morfológicos entre as duas novas espécies sustentam status taxonômicos distintos, resultantes de caminhos evolutivos independentes. O dimorfismo sexual associado às estruturas alares sugere a ação da seleção sexual. Estudos posteriores permitirão estimar a influência do formato da asa no isolamento pré-zigótico entre Anastrepha sp. 1 e Anastrepha sp. 2, e sobre possível hibridização introgressiva.",
            palavrasChave: [
                "Insetos-praga",
                "moscas-da-fruta",
                "divergência filogenética",
                "seleção sexual"
            ]
        },
        {
            id: "art-4",
            ano: 2015,
            categoria: "artigos",
            tipo: "Artigo publicado",
            tituloPt: "Morfometria Alar e Sinais Acústicos em <i>Ceratitis capitata</i> (2015)",
            tituloOriginal: "Wing Morphometry and Acoustic Signals in Sterile and Wild Males: Implications for Mating Success in <i>Ceratitis capitata</i>",
            autores: "João Maria Gomes Alencar de Souza, Paulo Augusto de Lima-Filho, Wagner Franco Molina, Lúcia Maria de Almeida, Milson Bezerra de Gouveia, Francisco Pepino de Macêdo, Raul Alberto Laumann & Beatriz Aguiar Jordão Paranhos",
            veiculo: "The Scientific World Journal, v. 2015, p. 1–9, 2015",
            linkLabel: "DOI",
            url: "https://doi.org/10.1155/2015/526969",
            foto: "assets/images/Pesquisa/Artigos/Ceratitis.png",
            logo: "assets/images/Pesquisa/Logos/The_cientific.png",
            descricao: "Avalia morfometria alar e sinais acústicos entre machos selvagens, irradiados com Co-60 e irradiados tratados com óleo de gengibre em <i>Ceratitis capitata</i>.",
            resumo: "The sterile insect technique (SIT) is widely utilized in the biological control of fruit flies of the family Tephritidae, particularly against the Mediterranean fruit fly. This study investigated the interaction between mating success and morphometric variation in the wings and the production of acoustic signals among three male groups of Ceratitis capitata (Wiedemann): (1) wild males, (2) irradiated with Co-60 (steriles), and (3) irradiated (steriles) and treated with ginger oil. The canonical variate analysis discriminated two groups (males irradiated and males wild), based on the morphological shape of the wings. Among males that emit buzz signals, wild males obtained copulation more frequently than males in Groups 2 and 3. The individuals of Group 3 achieved more matings than those in Group 2. Wild males displayed lower pulse duration, higher intervals between pulses, and higher dominant frequency. Regarding the reproductive success, the morphological differences in the wings' shape between accepted and nonaccepted males are higher in wild males than in the irradiated ones. The present results can be useful in programs using the sterile insect technique for biological control of C. capitata.",
            palavrasChave: []
        },
        {
            id: "art-5",
            ano: 2013,
            categoria: "artigos",
            tipo: "Artigo publicado",
            tituloPt: "Escolha de Parceiros Sexuais em <i>Anastrepha zenildae</i> (2013)",
            tituloOriginal: "Escolha de parceiros sexuais em <i>Anastrepha zenildae</i> (Zucchi, 1979, Diptera: Tephritidae): papel dos caracteres morfológicos",
            autores: "Lucia Maria de Almeida, Liana Lucas Rocha, Midiam Lima de Souza, Norma Helena Duarte Mendes & João Maria Gomes Alencar de Souza",
            veiculo: "Biotemas, v. 26, n. 2, p. 113–120, 2013",
            linkLabel: "DOI",
            url: "https://doi.org/10.5007/2175-7925.2013v26n2p113",
            foto: "assets/images/Pesquisa/Artigos/Parceiros.png",
            logo: "assets/images/Pesquisa/Logos/Biotemas.png",
            descricao: "Examina cinco caracteres morfométricos de machos de <i>Anastrepha zenildae</i> em arenas de lek, indicando seleção sexual sobre tórax, asa e assimetria de cerdas frontais.",
            resumo: "Machos de Anastrepha sexualmente ativos formam grupos e exibem comportamento de corte para atrair as fêmeas, formação típica da estratégia de lek. As fêmeas escolhem um macho para copular, provavelmente utilizando parâmetros morfológicos e comportamentais. Este estudo teve por objetivo identificar o papel dos caracteres morfológicos na seleção sexual de A. zenildae. As observações do comportamento de cópula foram realizadas em unidades experimentais (16 machos e 16 fêmeas virgens) durante a fotofase por três dias consecutivos. Machos que acasalaram foram marcados. Para as análises morfométricas dos machos foram utilizados cinco caracteres: comprimento da asa direita, comprimento do tórax, largura da cabeça, largura da face e número de cerdas da placa frontal. As medidas foram feitas a partir das imagens capturadas utilizando o programa Motic Imagens Plus 2.0. Para a maioria das características, os machos que obtiveram sucesso de cópula apresentaram valores médios mais elevados do que aqueles que não obtiveram sucesso. As variáveis comprimento do tórax, comprimento de asa e o módulo da diferença entre cerdas da placa frontal mostram-se alvos da seleção sexual, sugerindo que fêmeas podem discriminar os machos por tamanho durante a interação que ocorre na estratégia de lek.",
            palavrasChave: [
                "Assimetria flutuante",
                "Caracteres morfométricos",
                "Cerdas frontais",
                "Seleção sexual"
            ]
        },
        {
            id: "art-6",
            ano: 2011,
            categoria: "artigos",
            tipo: "Artigo publicado",
            tituloPt: "Padrão Temporal do Comportamento de Acasalamento de <i>Anastrepha zenildae</i> (2011)",
            tituloOriginal: "The temporal pattern of mating behavior of the fruit fly, <i>Anastrepha zenildae</i> in the laboratory",
            autores: "Lucia M. De Almeida, Arrilton Araújo, Norma H. D. Mendes, João M. G. A. de Souza & Alexandre A. L. Menezes",
            veiculo: "Journal of Insect Science, v. 11, p. 1–8, 2011",
            linkLabel: "DOI",
            url: "https://doi.org/10.1673/031.011.15101",
            foto: "assets/images/Pesquisa/Artigos/The_temporal.png",
            logo: "assets/images/Pesquisa/Logos/Internacional.png",
            descricao: "Caracteriza o ritmo circadiano de corte e cópula de <i>Anastrepha zenildae</i> em ciclo 12:12 L:D, com picos entre ZT 5 e ZT 7.",
            resumo: "The state of Rio Grande do Norte is an important fruit–producing and exporting area in northeastern Brazil. The success of this industry depends on fruit fly population control, especially in fly–free exporting zones. However, many fruits are not exported because of quarantine restrictions imposed by importing countries. A survey in the state has detected a considerable increase of the fruit fly, Anastrepha zenildae Zucchi (Diptera: Tephritidae), probably a result of the introduction of irrigated guava orchards that make fruit available all year. Knowledge of the sexual behavior of Tephritidae has great importance to pest control programs, particularly those that employ the Sterile Insect Technique. In order to characterize the reproductive behavior of A. zenildae, 32 individuals (16 males; 16 females) in each of six generations were submitted to an artificial 12:12 L:D cycle (750: < 1 lux, lights on 07:00-19:00) and observed over their lifetimes. The courtship and copulation occurred in leks and the episodes varied with the time of day, courtship being most frequent between zeitgeber time (ZT) 3 and ZT 7, peaking at ZT 5-6. Copulations occurred between ZT 2 and ZT 8, with a higher frequency between ZT 5-7 and a peak at ZT 6. Mean duration was 0.28 ± 0.03 min/male (range: 5-163 min). Males in the leks attempted to copulate mainly between ZT 3 and ZT 7 with a peak at ZT 6, and males outside leks peaked at ZT 7. The different timing of sexual behaviors among related sympatric species, including A. zenildae, may contribute to species isolation.",
            palavrasChave: [
                "copulation",
                "courtship",
                "reproductive isolation",
                "temporal isolation"
            ]
        },
        {
            id: "art-7",
            ano: 2007,
            categoria: "artigos",
            tipo: "Artigo publicado",
            tituloPt: "Assimetria de Cerdas em Espécies e Híbridos de <i>Anastrepha fraterculus</i> (2007)",
            tituloOriginal: "Asymmetry of frontal bristles and postocular setae in species and hybrids of the <i>Anastrepha fraterculus</i> complex (Diptera, Tephritidae)",
            autores: "João Maria G. A. Souza, Milson Gouveia, André L. P. Perondini & Denise Selivon",
            veiculo: "Genetics and Molecular Biology, v. 30, n. 1, p. 145–151, 2007",
            linkLabel: "DOI",
            url: "https://doi.org/10.1590/S1415-47572007000100025",
            foto: "assets/images/Pesquisa/Artigos/Asymmetry.png",
            logo: "assets/images/Pesquisa/Logos/Genetics.png",
            descricao: "Investiga assimetria flutuante de cerdas frontais e pós-oculares em populações naturais e híbridos F1 do complexo <i>Anastrepha fraterculus</i>.",
            resumo: "Asymmetry of the frontal bristles and postocular setae was studied in samples from natural populations and laboratory colonies of Anastrepha sp. 1 aff. fraterculus, of A. sp. 2 aff. fraterculus, and in F1 hybrids obtained from laboratory reciprocal crosses. Natural populations were sampled in a zone of sympatry and in two geographically distant regions with different climatic conditions. Asymmetry was scored as the differences between the number of bristles and of setae on the right and left sides of the head, males and females analyzed independently. The two traits exhibited variability according to the model of fluctuating asymmetry (FA). No significant differences among samples were found in the FA of frontal bristles. A significant FA was observed for the postocular setae of A. sp. 1 males from a southern population (Vacaria, RS) as compared to the asymmetry exhibited by males and females of some other samples. No significant differences in FA were observed among the interspecific hybrids and the laboratory samples of both parental species. The higher FA found in the males from Vacaria was attributed to climatic conditions prevailing in that region. The absence of a higher FA in hybrids may be related to the relatively recent evolutionary history of the two species.",
            palavrasChave: [
                "developmental instability",
                "fluctuating asymmetry",
                "fruit flies",
                "insect"
            ]
        }
    ];

    const EVENTOS_CIENTIFICOS = [
        {
            id: "ev-1",
            ano: 2026,
            categoria: "demais",
            titulo: "XXXVII Congresso de Iniciação Científica e Tecnológica da UFRN (eCICT 2026) — Natal, RN",
            tiposProducao: "8 Trabalhos completos publicados em anais",
            promovidoPor: "UFRN / PROPESQ",
            foto: "assets/images/Pesquisa/Congressos/Cict_2026.png",
            logo: "assets/images/Pesquisa/Logos/UFRN.png",
            url: "https://cict.propesq.ufrn.br/anais.php",
            descricao: "Oito trabalhos completos publicados nos anais do XXXVII Congresso de Iniciação Científica e Tecnológica da UFRN (2026) sobre diversidade de Tephritidae, Braconidae e Stratiomyidae, morfometria de Ptecticus testaceus e percepção etnozoológica.",
            trabalhos: [
                {
                    titulo: "Diversidade de Moscas-das-Frutas (Diptera: Tephritidae) e seus Parasitoides (Hymenoptera: Braconidae) na Zona de Proteção Ambiental 1 (ZPA-01) – Parque da Cidade Dom Nivaldo Monte",
                    autores: "LIMA, R. W. A.; FERREIRA, M. V. F.; PEDREGAL, B. C.; FERNANDES, G. M.; NICACIO BASÍLIO, J. V.; ALENCAR, J. M. G."
                },
                {
                    titulo: "Diversidade de Moscas-das-Frutas (Diptera: Tephritidae) e seus Parasitoides (Hymenoptera: Braconidea) na Zona de Proteção Ambiental 7 (ZPA-07) – Forte dos Reis Magos e seu Entorno",
                    autores: "FERREIRA, W. D. B.; NICACIO BASÍLIO, J. V.; FREIRE, I. Y. I.; SILVA, M. A.; ALENCAR, J. M. G."
                },
                {
                    titulo: "Diversidade de Moscas-das-Frutas (Diptera: Tephritidae), seus Parasitoides e entomofauna na Zona de Proteção Ambiental 2 (ZPA-2) - Parque Estadual das Dunas de Natal 'Jornalista Luiz Maria Alves'",
                    autores: "SILVA, M. A.; FERREIRA, M. V. F.; NICACIO BASÍLIO, J. V.; ALENCAR, J. M. G."
                },
                {
                    titulo: "Diversidade, distribuição e interações tritróficas de Braconidae (Hymenoptera) associados a moscas-das-frutas (Diptera: Tephritidae) no Rio Grande do Norte",
                    autores: "SILVA, P. V. C. F.; NICACIO BASÍLIO, J. V.; PEIXOTO, M. E. G. T.; ALENCAR, J. M. G."
                },
                {
                    titulo: "Diversidade e associações ecológicas de Stratiomyidae (Diptera) no Rio Grande do Norte",
                    autores: "FERREIRA, M. V. F.; NASCIMENTO, G. A.; SILVA, M. A.; LIMA, R. W. A.; NICACIO BASÍLIO, J. V.; ALENCAR, J. M. G."
                },
                {
                    titulo: "Morfometria linear aplicada ao estudo do dimorfismo sexual em Ptecticus testaceus (Fabricius, 1794) (Diptera: Stratiomyidae)",
                    autores: "NASCIMENTO, G. A.; FERREIRA, M. V. F.; NICACIO BASÍLIO, J. V.; ALENCAR, J. M. G."
                },
                {
                    titulo: "Ocorrência e diversidade de Tephritidae (Diptera) associados a botões florais no Parque Estadual das Dunas do Natal (ZPA 2), Rio Grande do Norte",
                    autores: "OLIVEIRA, A. J. S.; SILVA, M. A.; NICACIO BASÍLIO, J. V.; ALENCAR, J. M. G.; PEREIRA, M. V. T."
                },
                {
                    titulo: "Percepção Pública e Conhecimento Etnozoológico sobre Moscas-das-Frutas (Diptera: Tephritidae) na Matriz Urbana de Natal, RN",
                    autores: "CRUZ, S. C. M.; NICACIO BASÍLIO, J. V.; ALENCAR, J. M. G."
                }
            ]
        },
        {
            id: "ev-2",
            ano: 2026,
            categoria: "demais",
            titulo: "XXX Congresso Brasileiro de Entomologia (CBE 2026) — Recife, PE",
            tiposProducao: "14 Apresentações de trabalho registradas (Lattes 2026)",
            promovidoPor: "Sociedade Entomológica do Brasil (SEB)",
            foto: "assets/images/Pesquisa/Congressos/CBE_2026.png",
            logo: "assets/images/Pesquisa/Logos/SEB.png",
            url: "https://seb.org.br/cbe",
            descricao: "Apresentações de trabalho em entomologia registradas em 2026 no Lattes (itens 14–27 da seção de apresentações) sobre Anastrepha, Stratiomyidae, Braconidae, Nitidulidae e redes tritróficas.",
            trabalhos: [
                {
                    titulo: "Modelagem de nicho de Anastrepha fraterculus (wiedemann, 1830) na américa do sul: avaliação do potencial impacto em áreas não afetadas",
                    autores: "BASÍLIO, J. V. N.; DAL MOLIN, A."
                },
                {
                    titulo: "Avaliação do Dimorfismo Sexual em Anastrepha macrura Hendel, 1914 (Diptera: Tephritidae) por Meio de Morfometria Linear e Geométrica",
                    autores: "BASÍLIO, J. V. N.; SILVA, M. A.; ALENCAR, J. M. G.; DAL MOLIN, A."
                },
                {
                    titulo: "Distribuição Espacial e Diversidade de Moscas-das-Frutas (Diptera: Tephritidae) no Estado do Rio Grande do Norte, Brasil",
                    autores: "BASÍLIO, J. V. N.; SILVA, M. A.; NASCIMENTO, G. A.; LIMA, R. W. A.; FERREIRA, M. V. F.; PEIXOTO, M. E. G. T.; ALENCAR, J. M. G.; DAL MOLIN, A."
                },
                {
                    titulo: "Diversidade e interações ecológicas de Stratiomyidae (Diptera) no Rio Grande do Norte, Brasil",
                    autores: "FERREIRA, M. V. F.; BASÍLIO, J. V. N.; SILVA, M. A.; LIMA, R. W. A.; NASCIMENTO, G. A.; ALENCAR, J. M. G."
                },
                {
                    titulo: "Chave pictórica ilustrada como ferramenta parataxonômica no treinamento para identificação de fêmeas de Anastrepha Shiner, 1868 (Diptera: Tephritidae)",
                    autores: "FERREIRA, M. V. F.; BASÍLIO, J. V. N.; ALENCAR, J. M. G."
                },
                {
                    titulo: "A Caatinga como barreira ecológica: ocorrência e estabilidade faunística de espécies raras de Anastrepha Schiner, 1868 (Diptera: Tephritidae) no semiárido potiguar",
                    autores: "SILVA, P. V. C. F.; BASÍLIO, J. V. N.; NASCIMENTO, G. A.; ALENCAR, J. M. G."
                },
                {
                    titulo: "Novos registros de plantas hospedeiras para o desenvolvimento larval de Lobiopa insularis (Castelnau, 1840) (Coleoptera: Nitidulidae) no Brasil",
                    autores: "XAVIER, S. S. P.; BASÍLIO, J. V. N.; SILVA, M. A.; LIMA, R. W. A.; ALENCAR, J. M. G."
                },
                {
                    titulo: "Primeiro registro de Dictyotrypeta Hendel,1914 para o Nordeste do Brasil e novas associações hospedeiras em simpatria com Tomoplagia Coquillett,1910 (Diptera:Tephritidae)",
                    autores: "OLIVEIRA, A. J. S.; BASÍLIO, J. V. N.; SILVA, M. A.; FERREIRA, M. V. F.; ALENCAR, J. M. G."
                },
                {
                    titulo: "Disparidade na razão sexual de moscas-das-frutas (Diptera: Tephritidae) no Rio Grande do Norte: viés de captura ou manipulação por endossimbiontes ?",
                    autores: "OLIVEIRA, A. J. S.; BASÍLIO, J. V. N.; LIMA, R. W. A.; NASCIMENTO, G. A.; ALENCAR, J. M. G."
                },
                {
                    titulo: "A arquitetura morfológica do dimorfismo sexual em Ptecticus testaceus (Fabricius, 1805) (Diptera: Stratiomyidae): perspectivas da morfometria linear e geométrica",
                    autores: "NASCIMENTO, G. A.; BASÍLIO, J. V. N.; FERREIRA, M. V. F.; SILVA, M. A.; ALENCAR, J. M. G."
                },
                {
                    titulo: "Sincronia fenológica e nicho temporal restrito de Tefritídeos especialistas (Diptera: Tephritidae) em remanescentes de Mata Atlântica no Rio Grande do Norte",
                    autores: "NASCIMENTO, G. A.; BASÍLIO, J. V. N.; ALENCAR, J. M. G."
                },
                {
                    titulo: "Novos registros de plantas hospedeiras e parasitoides (Hymenoptera: Braconidae) para moscas-das-frutas (Diptera: Tephritidae) em restinga urbana no Nordeste brasileiro",
                    autores: "SILVA, M. A.; NICACIO BASÍLIO, J. V.; ALENCAR, J. M. G."
                },
                {
                    titulo: "Redes de Interação Tritrófica no Parque Estadual Dunas do Natal: Moscas-das-Frutas (Diptera: Tephritidae), Vespas Parasitóides (Braconidae) e Plantas Hospedeiras",
                    autores: "SILVA, M. A.; NICACIO BASÍLIO, J. V.; FERREIRA, M. V. F.; ALENCAR, J. M. G."
                },
                {
                    titulo: "Diversidade, distribuição e interações tritróficas de Braconidae (Hymenoptera) associados a moscas-dasfrutas (Diptera: Tephritidae) no Rio Grande do Norte",
                    autores: "SILVA, P. V. C. F.; NICACIO BASÍLIO, J. V.; PEIXOTO, M. E. G. T.; ALENCAR, J. M. G."
                }
            ]
        },
        {
            id: "ev-3",
            ano: 2010,
            categoria: "demais",
            titulo: "XXIII Congresso Brasileiro de Entomologia (CBE 2010) — Natal, RN",
            tiposProducao: "Registro histórico (sem anais completos no recorte enviado)",
            promovidoPor: "Sociedade Entomológica do Brasil (SEB)",
            foto: "assets/images/Pesquisa/Congressos/CBE_2010.png",
            logo: "assets/images/Pesquisa/Logos/SEB.png",
            url: "https://seb.org.br/cbe",
            descricao: "Evento histórico do acervo do laboratório; a relação individual de resumos/autores não consta no recorte do Lattes enviado.",
            trabalhos: []
        },
        {
            id: "ev-4",
            ano: 2010,
            categoria: "demais",
            titulo: "V European Conference on Behavioural Biology (ECBB 2010) — Ferrara, Itália",
            tiposProducao: "Registro histórico (sem anais completos no recorte enviado)",
            promovidoPor: "ESBB / Università degli Studi di Ferrara",
            foto: "assets/images/Pesquisa/Congressos/EECB_2010.png",
            logo: "assets/images/Pesquisa/Logos/SIE.png",
            url: "https://flore.unifi.it/retrieve/e398c378-c202-179a-e053-3705fe0a4cff/Abstract%20Book%20ECBB%202010.pdf",
            descricao: "Evento histórico do acervo do laboratório; a relação individual de resumos/autores não consta no recorte do Lattes enviado.",
            trabalhos: []
        },
        {
            id: "ev-5",
            ano: 2007,
            categoria: "demais",
            titulo: "XXV Encontro Anual de Etologia (EAE 2007) — São José do Rio Preto, SP",
            tiposProducao: "Registro histórico (sem anais completos no recorte enviado)",
            promovidoPor: "Sociedade Brasileira de Etologia (SBEt)",
            foto: "assets/images/Pesquisa/Congressos/EAE.png",
            logo: "assets/images/Pesquisa/Logos/SBET.png",
            url: "https://www.etologiabrasil.org.br/eae/encontro-anual-de-etologia-2007/",
            descricao: "Evento histórico do acervo do laboratório; a relação individual de resumos/autores não consta no recorte do Lattes enviado.",
            trabalhos: []
        },
        {
            id: "ev-6",
            ano: 2007,
            categoria: "demais",
            titulo: "X Simpósio de Controle Biológico (SICONBIOL 2007) — Brasília, DF",
            tiposProducao: "Registro histórico (sem anais completos no recorte enviado)",
            promovidoPor: "Sociedade Entomológica do Brasil (SEB)",
            foto: "assets/images/Pesquisa/Congressos/Siconbiol.png",
            logo: "assets/images/Pesquisa/Logos/SEB.png",
            url: "https://seb.org.br/siconbiol",
            descricao: "Evento histórico do acervo do laboratório; a relação individual de resumos/autores não consta no recorte do Lattes enviado.",
            trabalhos: []
        },
        {
            id: "ev-7",
            ano: 2006,
            categoria: "demais",
            titulo: "XXI Congresso Brasileiro de Entomologia (CBE 2006) — Recife, PE",
            tiposProducao: "Registro histórico (sem anais completos no recorte enviado)",
            promovidoPor: "Sociedade Entomológica do Brasil (SEB)",
            foto: "assets/images/Pesquisa/Congressos/CBE_2006.png",
            logo: "assets/images/Pesquisa/Logos/SEB.png",
            url: "https://seb.org.br/cbe",
            descricao: "Evento histórico do acervo do laboratório; a relação individual de resumos/autores não consta no recorte do Lattes enviado.",
            trabalhos: []
        },
        {
            id: "ev-8",
            ano: 2006,
            categoria: "demais",
            titulo: "7th International Symposium on Fruit Flies of Economic Importance (2006) — Salvador, BA",
            tiposProducao: "Registro histórico (sem anais completos no recorte enviado)",
            promovidoPor: "WGFFWH / SEB",
            foto: "assets/images/Pesquisa/Congressos/7th_International.png",
            logo: "assets/images/Pesquisa/Logos/Grupo.png",
            url: "https://repositorio.usp.br/item/001709928",
            descricao: "Evento histórico do acervo do laboratório; a relação individual de resumos/autores não consta no recorte do Lattes enviado.",
            trabalhos: []
        },
        {
            id: "ev-9",
            ano: 2005,
            categoria: "demais",
            titulo: "XVI Congresso de Iniciação Científica da UFRN (CIENTEC 2005) — Natal, RN",
            tiposProducao: "Registro histórico (sem anais completos no recorte enviado)",
            promovidoPor: "UFRN",
            foto: "assets/images/Pesquisa/Congressos/eCIT_2015.png",
            logo: "assets/images/Pesquisa/Logos/UFRN.png",
            url: "https://cict.propesq.ufrn.br/anais.php",
            descricao: "Evento histórico do acervo do laboratório; a relação individual de resumos/autores não consta no recorte do Lattes enviado.",
            trabalhos: []
        },
        {
            id: "ev-10",
            ano: 2004,
            categoria: "demais",
            titulo: "XX Congresso Brasileiro de Entomologia (CBE 2004) — Gramado, RS",
            tiposProducao: "Registro histórico (sem anais completos no recorte enviado)",
            promovidoPor: "Sociedade Entomológica do Brasil (SEB)",
            foto: "assets/images/Pesquisa/Congressos/CBE_2024.png",
            logo: "assets/images/Pesquisa/Logos/SEB.png",
            url: "https://seb.org.br/cbe",
            descricao: "Evento histórico do acervo do laboratório; a relação individual de resumos/autores não consta no recorte do Lattes enviado.",
            trabalhos: []
        },
        {
            id: "ev-11",
            ano: 1993,
            categoria: "demais",
            titulo: "XIV Congresso Brasileiro de Entomologia (CBE 1993) — Piracicaba, SP",
            tiposProducao: "Registro histórico (sem anais completos no recorte enviado)",
            promovidoPor: "Sociedade Entomológica do Brasil (SEB)",
            foto: "assets/images/Pesquisa/Congressos/CBE_1993.png",
            logo: "assets/images/Pesquisa/Logos/SEB.png",
            url: "https://seb.org.br/cbe",
            descricao: "Evento histórico do acervo do laboratório; a relação individual de resumos/autores não consta no recorte do Lattes enviado.",
            trabalhos: []
        }
    ];

    const GUIA_TIPOS_PRODUCAO = [
        {
            icone: "ri-article-line",
            titulo: "Artigo",
            descricao: "Estudo científico completo, revisado por pares e publicado em revista especializada, com resultados, discussão e conclusões consolidadas.",
            nota: "Artigo publicado em periódico"
        },
        {
            icone: "ri-file-text-line",
            titulo: "Trabalho completo",
            descricao: "Texto mais extenso publicado nos anais de um evento científico (com introdução, metodologia, resultados e conclusões), porém com formato e revisão geralmente mais curtos que os de um artigo de periódico.",
            nota: "Trabalho completo em anais"
        },
        {
            icone: "ri-file-list-2-line",
            titulo: "Resumo expandido",
            descricao: "Versão intermediária entre o resumo simples e o trabalho completo (normalmente de 2 a 4 páginas), apresentando os principais métodos, resultados e conclusões em formato condensado.",
            nota: "EIPE 2022 e 2023 no Lattes"
        },
        {
            icone: "ri-draft-line",
            titulo: "Resumo",
            descricao: "Síntese curta (em geral de 250 a 500 palavras) publicada no livro de resumos ou anais de um evento, com o objetivo, a metodologia, os principais achados e a conclusão do estudo.",
            nota: "XXIX CBE / XIII CLAE 2024 no Lattes"
        },
        {
            icone: "ri-slideshow-line",
            titulo: "Apresentação",
            descricao: "Exposição oral ou em pôster realizada durante um evento científico (congresso, simpósio ou encontro), podendo ou não gerar publicação em anais.",
            nota: "Comunicação ou pôster em evento"
        }
    ];

    const stripTags = (html) => String(html || "").replace(/<[^>]*>/g, "");

    const norm = (str) =>
        stripTags(str)
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase();

    document.addEventListener("DOMContentLoaded", () => {
        const statTotalArtigos = document.getElementById("stat-total-artigos");
        if (statTotalArtigos) {
            statTotalArtigos.textContent = ARTIGOS_CIENTIFICOS.length;
        }

        const guideGrid = document.getElementById("prod-guide-grid");
        const artigosGrid = document.getElementById("prod-artigos-grid");
        const eventosGrid = document.getElementById("prod-eventos-grid");
        const subblockArtigos = document.getElementById("prod-subblock-artigos");
        const subblockEventos = document.getElementById("prod-subblock-eventos");
        const countArtigos = document.getElementById("prod-count-artigos");
        const countEventos = document.getElementById("prod-count-eventos");
        const resultsCount = document.getElementById("prod-results-count");
        const emptyBox = document.getElementById("prod-empty");

        const filterBtns = document.querySelectorAll("#prod-category-filters .pesq-filter-btn");
        const searchInput = document.getElementById("prod-search");
        const yearSelect = document.getElementById("prod-year-filter");
        const resetBtn = document.getElementById("prod-reset-btn");
        const emptyResetBtn = document.getElementById("prod-empty-reset");

        const prodModalOverlay = document.getElementById("prod-modal-overlay");
        const prodModalBadges = document.getElementById("prod-modal-badges");
        const prodModalTitle = document.getElementById("prod-modal-title");
        const prodModalSub = document.getElementById("prod-modal-sub");
        const prodModalBody = document.getElementById("prod-modal-body");
        const prodModalExtLink = document.getElementById("prod-modal-ext-link");
        const prodModalClose = document.getElementById("prod-modal-close");
        const prodModalCloseFooter = document.getElementById("prod-modal-close-footer");

        if (!artigosGrid || !eventosGrid) return;

        if (guideGrid) {
            guideGrid.innerHTML = GUIA_TIPOS_PRODUCAO.map(
                (item) => `
                <article class="prod-guide-card">
                    <span class="prod-guide-card__icon"><i class="${item.icone}"></i></span>
                    <h5 class="prod-guide-card__title">${item.titulo}</h5>
                    <p class="prod-guide-card__desc">${item.descricao}</p>
                    <span class="prod-guide-card__note">${item.nota}</span>
                </article>
            `
            ).join("");
        }

        if (yearSelect) {
            const anos = Array.from(
                new Set([
                    ...ARTIGOS_CIENTIFICOS.map((a) => a.ano),
                    ...EVENTOS_CIENTIFICOS.map((e) => e.ano)
                ])
            ).sort((a, b) => b - a);

            anos.forEach((ano) => {
                const opt = document.createElement("option");
                opt.value = String(ano);
                opt.textContent = `Ano: ${ano}`;
                yearSelect.appendChild(opt);
            });
        }

        const prodState = {
            categoria: "todos",
            busca: "",
            ano: "todos"
        };

        const renderArtigoCard = (art) => `
            <article class="prod-item-card" title="${stripTags(art.tituloPt)}">
                <div class="prod-item-card__media">
                    <img
                        src="${art.foto}"
                        alt="${stripTags(art.tituloPt)}"
                        class="prod-item-card__img"
                        loading="lazy"
                        onerror="this.style.display='none'; this.parentElement.classList.add('is-img-error');"
                    >
                    <div class="prod-item-card__fallback">
                        <i class="ri-article-line"></i>
                        <span>${art.foto}</span>
                    </div>
                    <div class="prod-item-card__logo" title="${art.veiculo}">
                        <img
                            src="${art.logo}"
                            alt="Logo periódico - ${art.veiculo}"
                            loading="lazy"
                            onerror="this.parentElement.classList.add('is-logo-error');"
                        >
                    </div>
                </div>
                <div class="prod-item-card__body">
                    <div class="pesq-badges">
                        <span class="pesq-badge pesq-badge--artigo">${art.tipo}</span>
                        <span class="pesq-badge pesq-badge--code">${art.ano}</span>
                    </div>
                    <h5 class="prod-item-card__title">${art.tituloPt}</h5>
                    <p class="prod-item-card__orig">${art.tituloOriginal}</p>
                    <div class="prod-item-card__meta">
                        <span><i class="ri-user-3-line"></i> ${art.autores}</span>
                        <span><i class="ri-book-2-line"></i> ${art.veiculo}</span>
                    </div>
                    <p class="prod-item-card__desc">${art.descricao}</p>
                    <div class="prod-item-card__footer">
                        <span class="prod-item-card__year">${art.ano}</span>
                        <div class="prod-item-card__actions">
                            <button type="button" class="prod-expand-btn" data-open-prod="${art.id}" data-prod-type="artigo">
                                <i class="ri-eye-line"></i> Expandir
                            </button>
                            <a href="${art.url}" target="_blank" rel="noopener noreferrer" class="prod-ext-link">
                                ${art.linkLabel} <i class="ri-external-link-line"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </article>
        `;

        const renderEventoCard = (ev) => `
            <article class="prod-item-card" title="${stripTags(ev.titulo)}">
                <div class="prod-item-card__media">
                    <img
                        src="${ev.foto}"
                        alt="${stripTags(ev.titulo)}"
                        class="prod-item-card__img"
                        loading="lazy"
                        onerror="this.style.display='none'; this.parentElement.classList.add('is-img-error');"
                    >
                    <div class="prod-item-card__fallback">
                        <i class="ri-presentation-line"></i>
                        <span>${ev.foto}</span>
                    </div>
                    <div class="prod-item-card__logo" title="${ev.promovidoPor}">
                        <img
                            src="${ev.logo}"
                            alt="Logo instituição - ${ev.promovidoPor}"
                            loading="lazy"
                            onerror="this.parentElement.classList.add('is-logo-error');"
                        >
                    </div>
                </div>
                <div class="prod-item-card__body">
                    <div class="pesq-badges">
                        <span class="pesq-badge pesq-badge--evento">Evento</span>
                        <span class="pesq-badge pesq-badge--code">${ev.ano}</span>
                    </div>
                    <h5 class="prod-item-card__title">${ev.titulo}</h5>
                    <div class="prod-item-card__meta">
                        <span><i class="ri-file-list-3-line"></i> ${ev.tiposProducao}</span>
                        <span><i class="ri-building-2-line"></i> ${ev.promovidoPor}</span>
                    </div>
                    <p class="prod-item-card__desc">${ev.descricao}</p>
                    <div class="prod-item-card__footer">
                        <span class="prod-item-card__year">${ev.ano}</span>
                        <div class="prod-item-card__actions">
                            <button type="button" class="prod-expand-btn" data-open-prod="${ev.id}" data-prod-type="evento">
                                <i class="ri-eye-line"></i> Expandir
                            </button>
                            <a href="${ev.url}" target="_blank" rel="noopener noreferrer" class="prod-ext-link">
                                Anais <i class="ri-external-link-line"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </article>
        `;

        const matchesFilters = (item, isArticle) => {
            if (prodState.categoria !== "todos" && item.categoria !== prodState.categoria) {
                return false;
            }
            if (prodState.ano !== "todos" && String(item.ano) !== String(prodState.ano)) {
                return false;
            }
            const q = norm(prodState.busca.trim());
            if (q) {
                const trabalhosTexto = Array.isArray(item.trabalhos)
                    ? item.trabalhos.map((t) => `${t.titulo} ${t.autores}`).join(" ")
                    : "";
                const kwTexto = Array.isArray(item.palavrasChave)
                    ? item.palavrasChave.join(" ")
                    : "";
                const text = isArticle
                    ? [item.tituloPt, item.tituloOriginal, item.autores, item.veiculo, item.descricao, item.resumo, kwTexto, item.ano].join(" ")
                    : [item.titulo, item.tiposProducao, item.promovidoPor, item.descricao, trabalhosTexto, item.ano].join(" ");
                if (!norm(text).includes(q)) return false;
            }
            return true;
        };

        const renderProducao = () => {
            const artigosFiltrados = ARTIGOS_CIENTIFICOS.filter((a) => matchesFilters(a, true));
            const eventosFiltrados = EVENTOS_CIENTIFICOS.filter((e) => matchesFilters(e, false));

            artigosGrid.innerHTML = artigosFiltrados.map(renderArtigoCard).join("");
            eventosGrid.innerHTML = eventosFiltrados.map(renderEventoCard).join("");

            if (subblockArtigos) subblockArtigos.hidden = artigosFiltrados.length === 0;
            if (subblockEventos) subblockEventos.hidden = eventosFiltrados.length === 0;

            if (countArtigos) countArtigos.textContent = `${artigosFiltrados.length} artigo(s)`;
            if (countEventos) countEventos.textContent = `${eventosFiltrados.length} evento(s)`;

            const totalFiltrado = artigosFiltrados.length + eventosFiltrados.length;
            const totalGeral = ARTIGOS_CIENTIFICOS.length + EVENTOS_CIENTIFICOS.length;

            if (resultsCount) {
                resultsCount.textContent = `Exibindo ${totalFiltrado} de ${totalGeral} registro(s) (${artigosFiltrados.length} artigo(s) publicado(s) e ${eventosFiltrados.length} evento(s)/demais produções).`;
            }

            if (emptyBox) {
                emptyBox.hidden = totalFiltrado > 0;
            }
        };

        const closeProdModal = () => {
            if (!prodModalOverlay || prodModalOverlay.hidden) return;
            prodModalOverlay.hidden = true;
            document.body.classList.remove("pesq-modal-open");
        };

        const openProdModal = (id, type) => {
            if (!prodModalOverlay) return;

            if (type === "artigo") {
                const art = ARTIGOS_CIENTIFICOS.find((a) => a.id === id);
                if (!art) return;

                prodModalBadges.innerHTML = `
                    <span class="pesq-badge pesq-badge--artigo">${art.tipo}</span>
                    <span class="pesq-badge pesq-badge--code">${art.ano}</span>
                `;
                prodModalTitle.innerHTML = art.tituloPt;
                prodModalSub.innerHTML = art.tituloOriginal;

                const kwHtml = Array.isArray(art.palavrasChave) && art.palavrasChave.length
                    ? art.palavrasChave.map((kw) => `<span class="pesq-tag">${kw}</span>`).join("")
                    : `<span class="pesq-tag">Não informado no periódico</span>`;

                prodModalBody.innerHTML = `
                    <div class="pesq-info-grid">
                        <div class="pesq-info-item">
                            <span class="pesq-info-label">Autores</span>
                            <span class="pesq-info-value">${art.autores}</span>
                        </div>
                        <div class="pesq-info-item">
                            <span class="pesq-info-label">Revista / Periódico</span>
                            <span class="pesq-info-value">${art.veiculo}</span>
                        </div>
                        <div class="pesq-info-item">
                            <span class="pesq-info-label">DOI</span>
                            <span class="pesq-info-value">
                                <a href="${art.url}" target="_blank" rel="noopener noreferrer">${art.url}</a>
                            </span>
                        </div>
                    </div>

                    <div class="pesq-modal-block">
                        <h4><i class="ri-file-text-line"></i> Resumo</h4>
                        <p>${art.resumo || art.descricao}</p>
                    </div>

                    <div class="pesq-modal-block">
                        <h4><i class="ri-price-tag-3-line"></i> Palavras-chave</h4>
                        <div class="pesq-tags">${kwHtml}</div>
                    </div>
                `;

                if (prodModalExtLink) {
                    prodModalExtLink.href = art.url;
                    const labelEl = prodModalExtLink.querySelector("span");
                    if (labelEl) labelEl.textContent = "Acessar DOI";
                }
            } else {
                const ev = EVENTOS_CIENTIFICOS.find((e) => e.id === id);
                if (!ev) return;

                prodModalBadges.innerHTML = `
                    <span class="pesq-badge pesq-badge--evento">Evento</span>
                    <span class="pesq-badge pesq-badge--code">${ev.ano}</span>
                `;
                prodModalTitle.innerHTML = ev.titulo;
                prodModalSub.textContent = `${ev.promovidoPor} · ${ev.tiposProducao}`;

                const trabalhosHtml = Array.isArray(ev.trabalhos) && ev.trabalhos.length
                    ? `<div class="prod-trabalhos-list">
                        ${ev.trabalhos
                            .map(
                                (t) => `
                                <div class="prod-trabalho-item">
                                    <p class="prod-trabalho-titulo">${t.titulo}</p>
                                    <p class="prod-trabalho-autores"><i class="ri-user-3-line"></i> <span>${t.autores}</span></p>
                                </div>`
                            )
                            .join("")}
                        </div>`
                    : `<p>Os títulos e autores individuais deste evento não constam no recorte do Lattes enviado.</p>`;

                prodModalBody.innerHTML = `
                    <div class="pesq-modal-block">
                        <h4><i class="ri-file-list-3-line"></i> Trabalhos apresentados (${ev.trabalhos ? ev.trabalhos.length : 0})</h4>
                        ${trabalhosHtml}
                    </div>
                `;

                if (prodModalExtLink) {
                    prodModalExtLink.href = ev.url;
                    const labelEl = prodModalExtLink.querySelector("span");
                    if (labelEl) labelEl.textContent = "Acessar Anais";
                }
            }

            prodModalOverlay.hidden = false;
            document.body.classList.add("pesq-modal-open");
            if (prodModalBody) prodModalBody.scrollTop = 0;
            if (prodModalClose) setTimeout(() => prodModalClose.focus(), 20);
        };

        filterBtns.forEach((btn) => {
            btn.addEventListener("click", () => {
                filterBtns.forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");
                prodState.categoria = btn.dataset.prodCategory || "todos";
                renderProducao();
            });
        });

        if (searchInput) {
            searchInput.addEventListener("input", (e) => {
                prodState.busca = e.target.value;
                renderProducao();
            });
        }

        if (yearSelect) {
            yearSelect.addEventListener("change", (e) => {
                prodState.ano = e.target.value;
                renderProducao();
            });
        }

        const resetProducao = () => {
            prodState.categoria = "todos";
            prodState.busca = "";
            prodState.ano = "todos";
            if (searchInput) searchInput.value = "";
            if (yearSelect) yearSelect.value = "todos";
            filterBtns.forEach((b) => b.classList.toggle("active", b.dataset.prodCategory === "todos"));
            renderProducao();
        };

        if (resetBtn) resetBtn.addEventListener("click", resetProducao);
        if (emptyResetBtn) emptyResetBtn.addEventListener("click", resetProducao);

        document.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-open-prod]");
            if (btn) {
                openProdModal(btn.dataset.openProd, btn.dataset.prodType);
            }
        });

        if (prodModalClose) prodModalClose.addEventListener("click", closeProdModal);
        if (prodModalCloseFooter) prodModalCloseFooter.addEventListener("click", closeProdModal);
        if (prodModalOverlay) {
            prodModalOverlay.addEventListener("click", (e) => {
                if (e.target === prodModalOverlay) closeProdModal();
            });
        }
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && prodModalOverlay && !prodModalOverlay.hidden) {
                closeProdModal();
            }
        });

        renderProducao();
    });
})();

const navMenu = document.getElementById("nav-menu");
const navToggle = document.getElementById("nav-toggle");
const navClose = document.getElementById("nav-close");

if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
        navMenu.classList.add("show-menu");
    });
}

if (navClose && navMenu) {
    navClose.addEventListener("click", () => {
        navMenu.classList.remove("show-menu");
    });
}

document.querySelectorAll(".nav__menu .nav__link").forEach((link) => {
    link.addEventListener("click", () => {
        if (navMenu) navMenu.classList.remove("show-menu");
    });
});

/*=============== EMAIL JS (CONTATO) ===============*/
const contactForm = document.getElementById('contact-form'),
      contactSubject = document.getElementById('contact-subject'),
      contactEmail = document.getElementById('contact-email'),
      contactMessageText = document.getElementById('contact-message-text'),
      contactMessage = document.getElementById('contact-message');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Impede a página de recarregar

        if (
            contactSubject.value.trim() === '' ||
            contactEmail.value.trim() === '' ||
            contactMessageText.value.trim() === ''
        ) {
            contactMessage.style.color = '#d93025';
            contactMessage.textContent = 'Preencha assunto, e-mail e mensagem.';
            return;
        }

        if (typeof emailjs === 'undefined') {
            contactMessage.style.color = '#d93025';
            contactMessage.textContent = 'Serviço de envio indisponível no momento.';
            return;
        }

        contactMessage.style.color = 'var(--text-color-light, #666)';
        contactMessage.textContent = 'Enviando mensagem...';

        // Cole aqui os seus 3 códigos reais do painel do EmailJS (emailjs.com)
        emailjs.sendForm('labmosca', 'template_labmosca', '#contact-form', 'd2-tBrzMQoIkswxPe')
            .then(() => {
                contactMessage.style.color = '#188038';
                contactMessage.textContent = 'Mensagem enviada com sucesso!';
                contactForm.reset();

                setTimeout(() => {
                    contactMessage.textContent = '';
                }, 5000);
            }, (error) => {
                contactMessage.style.color = '#d93025';
                contactMessage.textContent = 'Erro ao enviar. Tente novamente ou use o WhatsApp/e-mail direto.';
                console.error('Erro EmailJS:', error);
            });
    });
}

if (typeof Swiper !== "undefined" && document.querySelector(".hero__swiper")) {
        new Swiper(".hero__swiper", {
            slidesPerView: 1,
            loop: true,
            grabCursor: true,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false, // continua girando após clique/arraste
                pauseOnMouseEnter: true,     // pausa ao passar o mouse no desktop
            },
            navigation: {
                nextEl: ".hero__swiper .swiper-button-next",
                prevEl: ".hero__swiper .swiper-button-prev",
            },
            pagination: {
                el: ".hero__swiper .swiper-pagination",
                clickable: true,
            },
        });
    }