// Referências do TCC BeeIA (rota /referencias, alvo do QR code do banner).
// Fontes: artigo final (BeeIA_Artigo_TCC2_v9, 29 referências) e banner 80x120 (que não traz lista,
// só o QR para esta página, mas cita métodos e ferramentas pelo nome).
// `source` = grupo em que a obra aparece na página; `cited` = onde ela é citada ('article', 'banner').
// As complementares (cited vazio) não estão na versão final: dialogam com os resultados do TCC2.

const scholar = (q) => `https://scholar.google.com/scholar?q=${encodeURIComponent(q)}`;
const books = (q) => `https://www.google.com/search?tbm=bks&q=${encodeURIComponent(q)}`;

export const tcc = {
  title: 'BeeIA - Desenvolvimento de Honeypots com Análise de Ameaças baseada em Inteligência Artificial',
  authors: 'Caio Silveira Guimarães Souza · Mayron Malaquias Oliveira',
  advisor: 'Prof. Pablo Coelho Ferreira, MsC',
  school: 'Centro Universitário IESB — Engenharia de Computação / Ciência da Computação — 2026',
  numbers: [
    // Artigo v9, Seção 5.4: banco de 06/09 a 12/11/2026.
    { val: '82.166', valEn: '82,166', pt: 'sessões de ataque registradas', en: 'attack sessions recorded' },
    { val: '12.037', valEn: '12,037', pt: 'endereços IP distintos', en: 'distinct IP addresses' },
    { val: '151', valEn: '151', pt: 'países de origem', en: 'source countries' },
    { val: '85,8%', valEn: '85.8%', pt: 'contra SSH e Telnet', en: 'against SSH and Telnet' },
  ],
  repo: 'https://github.com/Mayronmalaquias/tpotce-TCC',
  pdf: '/referencias.pdf',
  abnt:
    'SOUZA, Caio Silveira Guimarães; OLIVEIRA, Mayron Malaquias. BeeIA: desenvolvimento de honeypots com análise de ameaças baseada em inteligência artificial. 2026. Trabalho de Conclusão de Curso (Engenharia de Computação / Ciência da Computação) — Centro Universitário IESB, Brasília, 2026.',
};

// source: 'article' = fundamentos e trabalhos relacionados; 'methods' = artigo original de um
// método comparado (RF, SVM, XGBoost, LSTM, Transformer, scikit-learn); 'tool' = software ou
// serviço usado no sistema; 'extra' = leitura complementar (fora do artigo e do banner).
export const references = [
  // ─── Fundamentos e trabalhos relacionados (artigo) ────────
  {
    id: 'alahmadi',
    source: 'article',
    cited: ['article'],
    kind: 'conference',
    topics: ['eval'],
    year: 2022,
    authors: 'Bushra A. Alahmadi, Louise Axon, Ivan Martinovic',
    title: "99% False Positives: A Qualitative Study of SOC Analysts' Perspectives on Security Alarms",
    venue: '31st USENIX Security Symposium, p. 2783–2800',
    url: 'https://www.usenix.org/conference/usenixsecurity22/presentation/alahmadi',
    abnt:
      "ALAHMADI, Bushra A.; AXON, Louise; MARTINOVIC, Ivan. 99% false positives: a qualitative study of SOC analysts' perspectives on security alarms. In: USENIX SECURITY SYMPOSIUM, 31., 2022, Boston. Proceedings [...]. Berkeley: USENIX Association, 2022. p. 2783-2800. Disponível em: https://www.usenix.org/conference/usenixsecurity22/presentation/alahmadi. Acesso em: 8 nov. 2026.",
    pt: {
      summary:
        'Entrevistas com analistas de SOC mostram como o excesso de alertas falsos gera fadiga, desconfiança nas ferramentas e alertas ignorados, e o que os analistas esperam de uma boa ferramenta.',
      relation:
        'Dá evidência empírica ao problema que abre o TCC: a fadiga de alertas. É por isso que o BeeIA parte de honeypots (quase sem falso positivo) e entrega relatórios resumidos em vez de mais alertas.',
      usage:
        'Seção 1 do artigo. Contextualiza o desenho do dashboard (frontend/) e dos relatórios do LLM (backend/llm.py).',
    },
    en: {
      summary:
        'Interviews with SOC analysts show how a flood of false alarms causes fatigue, distrust in tools and ignored alerts, and what analysts expect from a good tool.',
      relation:
        'Gives empirical weight to the problem that opens the thesis: alert fatigue. That is why BeeIA starts from honeypots (almost no false positives) and delivers summarized reports instead of more alerts.',
      usage:
        'Section 1 of the paper. Frames the design of the dashboard (frontend/) and the LLM reports (backend/llm.py).',
    },
  },
  {
    id: 'alpaydin',
    source: 'article',
    cited: ['article'],
    kind: 'book',
    topics: ['ml'],
    year: 2021,
    authors: 'Ethem Alpaydin',
    title: 'Machine Learning (revised and updated edition)',
    venue: 'MIT Press — Essential Knowledge Series',
    url: 'https://mitpress.mit.edu/9780262542524/machine-learning/',
    abnt: 'ALPAYDIN, Ethem. Machine learning. Ed. rev. e atual. Cambridge, MA: MIT Press, 2021.',
    pt: {
      summary:
        'Introdução conceitual ao aprendizado de máquina: aprendizado supervisionado e não supervisionado, generalização, overfitting, avaliação de modelos e o papel dos dados na qualidade do resultado.',
      relation:
        'Sustenta a decisão de tratar a classificação de sessões como um problema supervisionado: os padrões de ataque podem ser rotulados previamente a partir do comportamento observado.',
      usage:
        'Seção 2.2 do artigo. Embasa a comparação entre Random Forest, SVM e XGBoost e a seleção do modelo por F1-macro com validação cruzada estratificada (k = 5) (ml/cowrie/train.py, ml/dionaea/train.py).',
    },
    en: {
      summary:
        'A conceptual introduction to machine learning: supervised vs. unsupervised learning, generalization, overfitting, model evaluation and how data quality drives results.',
      relation:
        'Supports framing session classification as a supervised problem: attack patterns can be labeled upfront from observed behavior.',
      usage:
        'Section 2.2 of the paper. Grounds the Random Forest vs. SVM vs. XGBoost comparison and model selection by macro-F1 under stratified cross-validation (k = 5) (ml/cowrie/train.py, ml/dionaea/train.py).',
    },
  },
  {
    id: 'arp',
    source: 'article',
    cited: ['article'],
    kind: 'conference',
    topics: ['eval', 'ml'],
    year: 2022,
    authors: 'Daniel Arp et al.',
    title: "Dos and Don'ts of Machine Learning in Computer Security",
    venue: '31st USENIX Security Symposium, p. 3971–3988',
    url: 'https://arxiv.org/abs/2010.09470',
    abnt:
      "ARP, Daniel et al. Dos and don'ts of machine learning in computer security. In: USENIX SECURITY SYMPOSIUM, 31., 2022, Boston. Proceedings [...]. Berkeley: USENIX Association, 2022. p. 3971-3988.",
    pt: {
      summary:
        'Levanta dez armadilhas recorrentes em trabalhos de ML para segurança, como viés de amostragem, rótulos imprecisos, vazamento de dados, avaliação só em laboratório e linhas de base fracas, e mostra como cada uma infla resultados.',
      relation:
        'Funciona como checklist para o BeeIA: o dataset sintético é um caso de viés de amostragem, e as duas features do Dionaea que não existem na captura real mostram o problema na prática.',
      usage:
        'Seções 3.4, 5.1, 5.5 e 6.2 do artigo. Justifica a validação real: 200 sessões sorteadas, rotuladas por dois revisores sem ver a resposta do modelo (data_pipeline/amostra_avaliacao.py, backend/rotulagem.py).',
    },
    en: {
      summary:
        'Lists ten recurring pitfalls in ML-for-security work, such as sampling bias, label inaccuracy, data snooping, lab-only evaluation and weak baselines, and shows how each inflates results.',
      relation:
        'Works as a checklist for BeeIA: the synthetic dataset is a case of sampling bias, and the two Dionaea features absent from real captures show the problem in practice.',
      usage:
        'Sections 3.4, 5.1, 5.5 and 6.2 of the paper. Grounds the real-world validation: 200 randomly drawn sessions labeled by two reviewers who never see the model answer (data_pipeline/amostra_avaliacao.py, backend/rotulagem.py).',
    },
  },
  {
    id: 'barros',
    source: 'article',
    cited: ['article'],
    kind: 'conference',
    topics: ['cti'],
    year: 2025,
    authors: 'Gustavo Antonio Souza de Barros, João José Costa Gondim',
    title: 'Inteligência de ameaças cibernéticas para melhoria na detecção e resposta a incidentes',
    venue: 'SBRC 2025 — Anais Estendidos, p. 41–52',
    url: 'https://doi.org/10.5753/sbrc_estendido.2025.6826',
    doi: '10.5753/sbrc_estendido.2025.6826',
    abnt:
      'BARROS, Gustavo Antonio Souza de; GONDIM, João José Costa. Inteligência de ameaças cibernéticas para melhoria na detecção e resposta a incidentes. In: SIMPÓSIO BRASILEIRO DE REDES DE COMPUTADORES E SISTEMAS DISTRIBUÍDOS, 43., 2025, Natal. Anais Estendidos [...]. Porto Alegre: Sociedade Brasileira de Computação, 2025. p. 41-52. DOI: 10.5753/sbrc_estendido.2025.6826.',
    pt: {
      summary:
        'Trabalho brasileiro (UnB) que mostra como usar inteligência de ameaças cibernéticas (CTI) para melhorar, na prática, a detecção e a resposta a incidentes.',
      relation:
        'Persegue a mesma meta do BeeIA: transformar telemetria técnica em informação acionável para a equipe de segurança.',
      usage:
        'Seção 1 (trabalhos relacionados) e Seção 6.3 (c) do artigo, na proposta de exportar os IoCs capturados em STIX/TAXII para o MISP.',
    },
    en: {
      summary:
        'Brazilian work (UnB) showing how cyber threat intelligence (CTI) can be used to improve incident detection and response in practice.',
      relation:
        'Pursues the same goal as BeeIA: turning technical telemetry into actionable information for the security team.',
      usage:
        'Section 1 (related work) and Section 6.3 (c) of the paper, in the proposal to export captured IoCs as STIX/TAXII to MISP.',
    },
  },
  {
    id: 'boffa',
    source: 'article',
    cited: ['article'],
    kind: 'article',
    topics: ['llm', 'honeypots'],
    year: 2024,
    authors: 'Matteo Boffa et al.',
    title: 'LogPrécis: Unleashing Language Models for Automated Malicious Log Analysis',
    venue: 'Computers & Security, v. 141, art. 103805',
    url: 'https://doi.org/10.1016/j.cose.2024.103805',
    doi: '10.1016/j.cose.2024.103805',
    abnt:
      'BOFFA, Matteo et al. LogPrécis: unleashing language models for automated malicious log analysis. Computers & Security, v. 141, art. 103805, 2024. DOI: 10.1016/j.cose.2024.103805.',
    pt: {
      summary:
        'Propõe o LogPrécis, que usa modelos de linguagem para ler sessões de shell registradas por honeypots e identificar, trecho a trecho, a tática do atacante (reconhecimento, persistência, execução etc.).',
      relation:
        'É o trabalho mais próximo da ideia de usar modelos de linguagem para interpretar ataques a honeypots. O BeeIA aplica o LLM um nível acima: em vez de rotular comandos, resume as sessões já classificadas para gestores.',
      usage:
        'Seções 1 e 2.4 do artigo, como evidência de que modelos de linguagem conseguem interpretar logs de honeypots.',
    },
    en: {
      summary:
        'Proposes LogPrécis, which uses language models to read shell sessions logged by honeypots and identify, segment by segment, the attacker tactic (recon, persistence, execution and so on).',
      relation:
        'The closest work to using language models to interpret honeypot attacks. BeeIA applies the LLM one level up: instead of labeling commands, it summarizes already classified sessions for managers.',
      usage:
        'Sections 1 and 2.4 of the paper, as evidence that language models can interpret honeypot logs.',
    },
  },
  {
    id: 'domingos',
    source: 'article',
    cited: ['article'],
    kind: 'article',
    topics: ['ml', 'data'],
    year: 2012,
    authors: 'Pedro Domingos',
    title: 'A Few Useful Things to Know About Machine Learning',
    venue: 'Communications of the ACM, v. 55, n. 10, p. 78–87',
    url: 'https://doi.org/10.1145/2347736.2347755',
    doi: '10.1145/2347736.2347755',
    abnt:
      'DOMINGOS, Pedro. A few useful things to know about machine learning. Communications of the ACM, v. 55, n. 10, p. 78-87, 2012. DOI: 10.1145/2347736.2347755.',
    pt: {
      summary:
        'Ensaio com lições práticas de aprendizado de máquina: o que importa é generalizar, mais dados costumam vencer algoritmos sofisticados e a engenharia de features é, muitas vezes, o fator decisivo.',
      relation:
        'Sustenta a escolha de investir nas features (13 no Cowrie, 7 no Dionaea) mais do que no algoritmo. Os resultados confirmaram: RF, SVM e XGBoost empataram, e o modelo do Dionaea reconhece força bruta com F1 de 0,955 só pelo ritmo e volume das conexões.',
      usage:
        'Seção 2.3 do artigo. Embasa data_pipeline/extract_features.py e a extração em tempo real feita por backend/classifier.py.',
    },
    en: {
      summary:
        'An essay of practical machine learning lessons: generalization is what counts, more data often beats a cleverer algorithm, and feature engineering is frequently the deciding factor.',
      relation:
        'Backs the choice to invest in features (13 for Cowrie, 7 for Dionaea) more than in the algorithm. The results agreed: RF, SVM and XGBoost tied, and the Dionaea model spots brute force with F1 0.955 from connection pace and volume alone.',
      usage:
        'Section 2.3 of the paper. Grounds data_pipeline/extract_features.py and the real-time extraction in backend/classifier.py.',
    },
  },
  {
    id: 'huang',
    source: 'article',
    cited: ['article'],
    kind: 'article',
    topics: ['honeypots', 'ml'],
    year: 2019,
    authors: 'Cheng Huang et al.',
    title: 'Automatic Identification of Honeypot Server Using Machine Learning Techniques',
    venue: 'Security and Communication Networks, v. 2019, art. 2627608',
    url: 'https://doi.org/10.1155/2019/2627608',
    doi: '10.1155/2019/2627608',
    abnt:
      'HUANG, Cheng et al. Automatic identification of honeypot server using machine learning techniques. Security and Communication Networks, v. 2019, art. 2627608, 2019. DOI: 10.1155/2019/2627608.',
    pt: {
      summary:
        'Aplica Random Forest a características de rede e de aplicação para identificar automaticamente se um servidor é um honeypot, mostrando o lado do atacante.',
      relation:
        'Usa a mesma família de modelo do BeeIA e lembra que honeypots podem ser detectados (fingerprinting). Isso ajuda a explicar o tráfego real: 97,7% das sessões do Cowrie foram força bruta e 56% da amostra revisada apenas abre e fecha a conexão.',
      usage:
        'Seções 1 e 2.3 do artigo (trabalhos relacionados e features derivadas do comportamento). Motiva cuidados de configuração dos honeypots.',
    },
    en: {
      summary:
        'Applies Random Forest to network and application features to automatically tell whether a server is a honeypot, showing the attacker side.',
      relation:
        'Uses the same model family as BeeIA and is a reminder that honeypots can be fingerprinted. It helps explain the real traffic: 97.7% of Cowrie sessions were brute force and 56% of the reviewed sample just opens and closes the connection.',
      usage:
        'Sections 1 and 2.3 of the paper (related work and behavior-derived features). Motivates careful honeypot configuration.',
    },
  },
  {
    id: 'johnson',
    source: 'article',
    cited: ['article'],
    kind: 'report',
    topics: ['cti'],
    year: 2016,
    authors: 'Chris Johnson et al.',
    title: 'Guide to Cyber Threat Information Sharing (NIST SP 800-150)',
    venue: 'National Institute of Standards and Technology (NIST)',
    url: 'https://doi.org/10.6028/NIST.SP.800-150',
    doi: '10.6028/NIST.SP.800-150',
    abnt:
      'JOHNSON, Chris et al. Guide to cyber threat information sharing. Gaithersburg: National Institute of Standards and Technology, 2016. (NIST Special Publication 800-150). DOI: 10.6028/NIST.SP.800-150.',
    pt: {
      summary:
        'Guia do NIST para compartilhar informações sobre ameaças: tipos de informação (indicadores, TTPs, alertas), benefícios e riscos, e como montar e participar de comunidades de compartilhamento.',
      relation:
        'Orienta o próximo passo natural do BeeIA: IPs, hashes de malware e padrões de ataque capturados são indicadores de comprometimento (IoCs) que podem ser compartilhados.',
      usage:
        'Seção 6.3 (c) do artigo, trabalhos futuros: exportação de IoCs em STIX/TAXII para o MISP.',
    },
    en: {
      summary:
        'NIST guide to sharing threat information: kinds of information (indicators, TTPs, alerts), benefits and risks, and how to build and join sharing communities.',
      relation:
        "Points to BeeIA's natural next step: the captured IPs, malware hashes and attack patterns are indicators of compromise (IoCs) that can be shared.",
      usage:
        'Section 6.3 (c) of the paper, future work: exporting IoCs as STIX/TAXII to MISP.',
    },
  },
  {
    id: 'kurose',
    source: 'article',
    cited: ['article'],
    kind: 'book',
    topics: ['networks'],
    year: 2021,
    authors: 'James F. Kurose, Keith W. Ross',
    title: 'Redes de Computadores e a Internet: Uma Abordagem Top-Down (8ª edição)',
    venue: 'Bookman',
    url: books('Kurose Ross Redes de Computadores e a Internet uma abordagem top-down 8ª edição'),
    abnt:
      'KUROSE, James F.; ROSS, Keith W. Redes de computadores e a Internet - uma abordagem top-down. 8. ed. Porto Alegre: Bookman, 2021.',
    pt: {
      summary:
        'Ensina redes de cima para baixo, partindo da camada de aplicação até a física. Cobre sockets, TCP/UDP, DNS, segurança e gerenciamento de redes.',
      relation:
        'Ajuda a interpretar sessões SSH, tentativas de login e downloads via wget/curl como fluxos de protocolo.',
      usage:
        'Seção 2.1 do artigo, na descrição do Cowrie (SSH na porta 22, Telnet na 23). Apoia a modelagem das sessões e a arquitetura de rede do ambiente.',
    },
    en: {
      summary:
        'Teaches networking top-down, from the application layer to the physical one. Covers sockets, TCP/UDP, DNS, security and network management.',
      relation:
        'Helps read SSH sessions, login attempts and wget/curl downloads as protocol flows.',
      usage:
        'Section 2.1 of the paper, describing Cowrie (SSH on port 22, Telnet on 23). Supports session modeling and the network layout.',
    },
  },
  {
    id: 'lee',
    source: 'article',
    cited: ['article'],
    kind: 'conference',
    topics: ['networks'],
    year: 2008,
    authors: 'Edward A. Lee',
    title: 'Cyber Physical Systems: Design Challenges',
    venue: '11th IEEE ISORC, p. 363–369',
    url: 'https://doi.org/10.1109/ISORC.2008.25',
    doi: '10.1109/ISORC.2008.25',
    abnt:
      'LEE, Edward A. Cyber physical systems: design challenges. In: IEEE INTERNATIONAL SYMPOSIUM ON OBJECT AND COMPONENT-ORIENTED REAL-TIME DISTRIBUTED COMPUTING, 11., 2008, Orlando. Proceedings [...]. [S. l.]: IEEE, 2008. p. 363-369. DOI: 10.1109/ISORC.2008.25.',
    pt: {
      summary:
        'Define sistemas ciber-físicos (CPS) como a integração entre computação e processos físicos e discute os desafios de projeto: tempo, concorrência e confiabilidade.',
      relation:
        'Explica o lado ciber-físico previsto para o BeeIA: além da camada computacional, a implantação num servidor físico dedicado e um alerta sonoro e luminoso disparado pelos ataques detectados.',
      usage:
        'Seção 1 do artigo. A camada física segue em desenvolvimento (Seção 6.3 (f)); nesta etapa a coleta foi feita na AWS.',
    },
    en: {
      summary:
        'Defines cyber-physical systems (CPS) as the integration of computation with physical processes and discusses design challenges: timing, concurrency and reliability.',
      relation:
        'Explains the cyber-physical side planned for BeeIA: beyond the software layer, deployment on a dedicated physical server and a sound and light alert fired by detected attacks.',
      usage:
        'Section 1 of the paper. The physical layer is still in progress (Section 6.3 (f)); at this stage capture ran on AWS.',
    },
  },
  {
    id: 'leite',
    source: 'article',
    cited: ['article'],
    kind: 'conference',
    topics: ['cti'],
    year: 2022,
    authors: 'Cristoffer Leite et al.',
    title: 'Actionable Cyber Threat Intelligence for Automated Incident Response',
    venue: 'Secure IT Systems — NordSec 2022 (LNCS, v. 13700), p. 368–385',
    url: 'https://doi.org/10.1007/978-3-031-22295-5_20',
    doi: '10.1007/978-3-031-22295-5_20',
    abnt:
      'LEITE, Cristoffer et al. Actionable cyber threat intelligence for automated incident response. In: REISER, Hans P.; KYAS, Marcel (ed.). Secure IT Systems - NordSec 2022. Cham: Springer, 2022. p. 368-385. (Lecture Notes in Computer Science, v. 13700). DOI: 10.1007/978-3-031-22295-5_20.',
    pt: {
      summary:
        'Propõe tornar a inteligência de ameaças acionável: enriquecer os indicadores e convertê-los automaticamente em ações de resposta a incidentes.',
      relation:
        'Inspira a resposta automática do BeeIA: o IP de origem vai para o iptables quando a confiança do classificador passa de 95%.',
      usage:
        'Seções 1 e 3.3 do artigo; backend/firewall.py. O bloqueio ficou desligado de propósito durante a coleta, porque bloquear os atacantes interromperia a própria captura.',
    },
    en: {
      summary:
        'Proposes making threat intelligence actionable: enriching indicators and automatically turning them into incident response actions.',
      relation:
        "Inspires BeeIA's automated response: the source IP goes to iptables when classifier confidence exceeds 95%.",
      usage:
        'Sections 1 and 3.3 of the paper; backend/firewall.py. Blocking was kept off on purpose during capture, since blocking attackers would stop the capture itself.',
    },
  },
  {
    id: 'mitre',
    source: 'article',
    cited: ['article'],
    kind: 'framework',
    topics: ['cti', 'honeypots'],
    year: null,
    authors: 'The MITRE Corporation',
    title: 'MITRE ATT&CK®',
    venue: 'attack.mitre.org',
    url: 'https://attack.mitre.org/',
    abnt: 'MITRE CORPORATION. MITRE ATT&CK. [S. l.], 2026. Disponível em: https://attack.mitre.org. Acesso em: 8 nov. 2026.',
    pt: {
      summary:
        'Catálogo aberto de táticas (o objetivo do atacante) e técnicas (como ele chega lá), construído a partir de ataques reais. Linguagem comum entre SOCs, fornecedores e pesquisadores.',
      relation:
        'As classes do BeeIA mapeiam bem em técnicas ATT&CK: brute_force em Brute Force (T1110), recon em Discovery, malware_download em Ingress Tool Transfer (T1105) e reverse shell em Command and Scripting Interpreter (T1059).',
      usage:
        'Seção 6.3 (d) do artigo, trabalho futuro: rotular cada sessão também com o ID ATT&CK, para os relatórios do LLM falarem a língua dos analistas.',
    },
    en: {
      summary:
        'An open catalog of tactics (the attacker goal) and techniques (how they get there), built from real attacks. The common language between SOCs, vendors and researchers.',
      relation:
        'BeeIA classes map neatly onto ATT&CK techniques: brute_force to Brute Force (T1110), recon to Discovery, malware_download to Ingress Tool Transfer (T1105) and reverse shell to Command and Scripting Interpreter (T1059).',
      usage:
        'Section 6.3 (d) of the paper, future work: also tag each session with its ATT&CK ID so the LLM reports speak the analysts’ language.',
    },
  },
  {
    id: 'ozkok',
    source: 'article',
    cited: ['article'],
    kind: 'conference',
    topics: ['llm', 'honeypots'],
    year: 2024,
    authors: 'Meryem Berfin Ozkok et al.',
    title: "Honeypot's Best Friend? Investigating ChatGPT's Ability to Evaluate Honeypot Logs",
    venue: 'European Interdisciplinary Cybersecurity Conference (EICC), p. 128–135',
    url: 'https://doi.org/10.1145/3655693.3655716',
    doi: '10.1145/3655693.3655716',
    abnt:
      "OZKOK, Meryem Berfin et al. Honeypot's best friend? Investigating ChatGPT's ability to evaluate honeypot logs. In: EUROPEAN INTERDISCIPLINARY CYBERSECURITY CONFERENCE, 2024, Xanthi. Proceedings [...]. New York: ACM, 2024. p. 128-135. DOI: 10.1145/3655693.3655716.",
    pt: {
      summary:
        'Avalia se o ChatGPT consegue analisar e explicar logs reais de honeypots: entender o que o atacante tentou, classificar a atividade e apontar riscos.',
      relation:
        'Valida a ideia do módulo LLM do BeeIA e alerta para seus limites. No BeeIA, o relatório foi coerente e acionável, mas trouxe termos sem tradução e uma faixa de IPs ambígua: a revisão humana segue necessária.',
      usage: 'Seções 1, 2.4 e 5.3 do artigo.',
    },
    en: {
      summary:
        'Evaluates whether ChatGPT can analyze and explain real honeypot logs: understand what the attacker tried, classify the activity and point out risks.',
      relation:
        "Validates the idea behind BeeIA's LLM module and flags its limits. In BeeIA the report was coherent and actionable, but it left untranslated terms and an ambiguous IP range: human review is still needed.",
      usage: 'Sections 1, 2.4 and 5.3 of the paper.',
    },
  },
  {
    id: 'provos',
    source: 'article',
    cited: ['article'],
    kind: 'book',
    topics: ['honeypots'],
    year: 2007,
    authors: 'Niels Provos, Thorsten Holz',
    title: 'Virtual Honeypots: From Botnet Tracking to Intrusion Detection',
    venue: 'Addison-Wesley',
    url: books('Provos Holz Virtual Honeypots From Botnet Tracking to Intrusion Detection'),
    abnt:
      'PROVOS, Niels; HOLZ, Thorsten. Virtual honeypots: from botnet tracking to intrusion detection. Upper Saddle River: Addison-Wesley, 2007.',
    pt: {
      summary:
        'Livro de referência sobre honeypots virtuais: baixa e alta interação, Honeyd, honeypots híbridos e do lado do cliente, rastreamento de botnets e análise de malware.',
      relation:
        'Fornece a classificação por nível de interatividade que posiciona os honeypots do BeeIA: Cowrie de média a alta, Dionaea de baixa a média.',
      usage:
        'Seções 1 e 2.1 do artigo. Contexto para emular serviços em containers (docker-compose.yml) em vez de manter máquinas vulneráveis reais.',
    },
    en: {
      summary:
        'The reference book on virtual honeypots: low vs. high interaction, Honeyd, hybrid and client-side honeypots, botnet tracking and malware analysis.',
      relation:
        "Provides the interaction-level taxonomy that places BeeIA's honeypots: Cowrie medium to high, Dionaea low to medium.",
      usage:
        'Sections 1 and 2.1 of the paper. Context for emulating services in containers (docker-compose.yml) instead of running real vulnerable machines.',
    },
  },
  {
    id: 'sommer',
    source: 'article',
    cited: ['article'],
    kind: 'conference',
    topics: ['eval', 'ml'],
    year: 2010,
    authors: 'Robin Sommer, Vern Paxson',
    title: 'Outside the Closed World: On Using Machine Learning for Network Intrusion Detection',
    venue: 'IEEE Symposium on Security and Privacy (S&P), p. 305–316',
    url: 'https://doi.org/10.1109/SP.2010.25',
    doi: '10.1109/SP.2010.25',
    abnt:
      'SOMMER, Robin; PAXSON, Vern. Outside the closed world: on using machine learning for network intrusion detection. In: IEEE SYMPOSIUM ON SECURITY AND PRIVACY, 2010, Oakland. Proceedings [...]. [S. l.]: IEEE, 2010. p. 305-316. DOI: 10.1109/SP.2010.25.',
    pt: {
      summary:
        'Artigo clássico que explica por que modelos de detecção de intrusão que brilham em laboratório raramente funcionam em redes reais: alto custo de erro, tráfego muito diverso, falta de dados representativos e dificuldade de avaliar.',
      relation:
        'Antecipa o achado central do TCC: o modelo do Dionaea com F1-macro = 1,00 em dados sintéticos colapsou no tráfego real (99,2% das sessões numa só classe e duas classes nunca previstas). Retreinado com tráfego real, o comportamento generaliza: F1-macro de 0,868, ou 0,826 sem os indicadores que definem os rótulos.',
      usage:
        'Seções 5.1, 5.5 e 6.2 do artigo: o resultado perfeito em dados sintéticos não prevê o desempenho em tráfego real.',
    },
    en: {
      summary:
        'The classic paper on why intrusion detection models that shine in the lab rarely work on real networks: high cost of errors, highly diverse traffic, lack of representative data and hard evaluation.',
      relation:
        'Anticipates the core finding: the Dionaea model with macro-F1 = 1.00 on synthetic data collapsed on real traffic (99.2% of sessions in one class, two classes never predicted). Retrained on real traffic, behavior generalizes: macro-F1 0.868, or 0.826 without the indicators the labels derive from.',
      usage:
        'Sections 5.1, 5.5 and 6.2 of the paper: a perfect score on synthetic data does not predict real-traffic performance.',
    },
  },
  {
    id: 'spitzner',
    source: 'article',
    cited: ['article'],
    kind: 'book',
    topics: ['honeypots'],
    year: 2002,
    authors: 'Lance Spitzner',
    title: 'Honeypots: Tracking Hackers',
    venue: 'Addison-Wesley',
    url: 'https://www.oreilly.com/library/view/honeypots-tracking-hackers/0321108957/',
    abnt: 'SPITZNER, Lance. Honeypots: tracking hackers. Boston: Addison-Wesley, 2002.',
    pt: {
      summary:
        'Obra que consolidou o conceito de honeypot: um recurso cujo valor está justamente em ser sondado, atacado ou comprometido. Apresenta a taxonomia por nível de interação (baixa, média, alta), as vantagens sobre IDS tradicionais e os riscos legais e operacionais de manter uma isca exposta.',
      relation:
        'É a base teórica do projeto inteiro. A premissa de que "honeypot não tem tráfego legítimo, então toda interação é hostil" é o que permite ao BeeIA rotular dados com poucos falsos positivos.',
      usage:
        'Seções 1 e 2.1 do artigo. Justifica a escolha do Cowrie (média/alta interação, SSH/Telnet) e do Dionaea (baixa/média interação, captura de malware) e o isolamento em containers.',
    },
    en: {
      summary:
        'The book that defined the honeypot concept: a resource whose value lies in being probed, attacked or compromised. Covers the low/medium/high interaction taxonomy, advantages over traditional IDS and the legal and operational risks of running an exposed decoy.',
      relation:
        'The theoretical foundation of the whole project. The premise that "a honeypot has no legitimate traffic, so every interaction is hostile" is what lets BeeIA label data with very few false positives.',
      usage:
        'Sections 1 and 2.1 of the paper. Justifies picking Cowrie (medium/high interaction, SSH/Telnet) and Dionaea (low/medium interaction, malware capture) and isolating them in containers.',
    },
  },
  {
    id: 'spyros',
    source: 'article',
    cited: ['article'],
    kind: 'conference',
    topics: ['honeypots', 'ml', 'cti'],
    year: 2022,
    authors: 'Arnolnt Spyros et al.',
    title: 'Towards Continuous Enrichment of Cyber Threat Intelligence: A Study on a Honeypot Dataset',
    venue: 'IEEE International Conference on Cyber Security and Resilience (CSR), p. 267–272',
    url: 'https://doi.org/10.1109/CSR54599.2022.9850295',
    doi: '10.1109/CSR54599.2022.9850295',
    abnt:
      'SPYROS, Arnolnt et al. Towards continuous enrichment of cyber threat intelligence: a study on a honeypot dataset. In: IEEE INTERNATIONAL CONFERENCE ON CYBER SECURITY AND RESILIENCE, 2022. Proceedings [...]. [S. l.]: IEEE, 2022. p. 267-272. DOI: 10.1109/CSR54599.2022.9850295.',
    pt: {
      summary:
        'Estuda incidentes capturados por um honeypot implantado em nuvem e usa classificadores de conjunto, como Random Forest e XGBoost, para categorizá-los e enriquecer continuamente a inteligência de ameaças.',
      relation:
        'É o trabalho relacionado mais parecido com o BeeIA: honeypot em nuvem e classificadores de conjunto. O BeeIA soma a camada de LLM e mede a diferença entre dados sintéticos e reais.',
      usage: 'Seções 1 e 2.3 do artigo (trabalhos relacionados e features derivadas do comportamento das sessões).',
    },
    en: {
      summary:
        'Studies incidents captured by a cloud-deployed honeypot and uses ensemble classifiers such as Random Forest and XGBoost to categorize them and continuously enrich threat intelligence.',
      relation:
        'The related work closest to BeeIA: a cloud honeypot plus ensemble classifiers. BeeIA adds the LLM layer and measures the gap between synthetic and real data.',
      usage: 'Sections 1 and 2.3 of the paper (related work and features derived from session behavior).',
    },
  },
  {
    id: 'tanenbaum',
    source: 'article',
    cited: ['article'],
    kind: 'book',
    topics: ['networks'],
    year: 2021,
    authors: 'Andrew S. Tanenbaum, Nick Feamster, David Wetherall',
    title: 'Redes de Computadores (6ª edição)',
    venue: 'Pearson / Bookman',
    url: books('Tanenbaum Feamster Wetherall Redes de Computadores 6ª edição'),
    abnt:
      'TANENBAUM, Andrew; FEAMSTER, Nick; WETHERALL, David. Redes de computadores. Tradução: Daniel Vieira. 6. ed. [São Paulo]: Pearson; Porto Alegre: Bookman, 2021. E-book.',
    pt: {
      summary:
        'Referência clássica de redes: camadas, TCP/IP, portas e serviços, segurança de rede, firewalls e protocolos de aplicação como SSH, FTP e HTTP.',
      relation:
        'Dá o vocabulário para entender o que os honeypots emulam (SSH, Telnet, SMB, FTP, MSSQL, MQTT) e o que significa um port scan ou uma sondagem de serviço.',
      usage:
        'Seção 2.1 do artigo (protocolos emulados pelo Dionaea). Base para as features de rede (portas distintas, intervalos entre conexões), para mover o SSH administrativo para a porta 2222 e para o bloqueio de IPs via iptables (backend/firewall.py).',
    },
    en: {
      summary:
        'The classic networking reference: layers, TCP/IP, ports and services, network security, firewalls and application protocols like SSH, FTP and HTTP.',
      relation:
        'Provides the vocabulary for what the honeypots emulate (SSH, Telnet, SMB, FTP, MSSQL, MQTT) and what a port scan or service probe actually is.',
      usage:
        'Section 2.1 of the paper (protocols emulated by Dionaea). Basis for the network features (distinct ports, inter-connection intervals), for moving admin SSH to port 2222 and for IP blocking through iptables (backend/firewall.py).',
    },
  },
  {
    id: 'tavallaee',
    source: 'article',
    cited: ['article'],
    kind: 'conference',
    topics: ['eval', 'data'],
    year: 2009,
    authors: 'Mahbod Tavallaee, Ebrahim Bagheri, Wei Lu, Ali A. Ghorbani',
    title: 'A Detailed Analysis of the KDD CUP 99 Data Set',
    venue: 'IEEE Symposium on Computational Intelligence for Security and Defense Applications (CISDA), p. 1–6',
    url: 'https://doi.org/10.1109/CISDA.2009.5356528',
    doi: '10.1109/CISDA.2009.5356528',
    abnt:
      'TAVALLAEE, Mahbod et al. A detailed analysis of the KDD CUP 99 data set. In: IEEE SYMPOSIUM ON COMPUTATIONAL INTELLIGENCE FOR SECURITY AND DEFENSE APPLICATIONS, 2009, Ottawa. Proceedings [...]. [S. l.]: IEEE, 2009. p. 1-6. DOI: 10.1109/CISDA.2009.5356528.',
    pt: {
      summary:
        'Mostra que o KDD Cup 99, base de detecção de intrusão mais usada na época, tinha registros duplicados e distribuição que inflava a acurácia. Propõe o NSL-KDD como versão corrigida.',
      relation:
        'O artigo cita o NSL-KDD como benchmark em que o XGBoost se destaca. Este trabalho mostra que o próprio dataset influencia o resultado, o mesmo alerta que os dados sintéticos do BeeIA deram.',
      usage:
        'Seções 1 e 2.2 do artigo: limites da detecção por assinatura, XGBoost e benchmarks, e qualidade do dataset de treino.',
    },
    en: {
      summary:
        'Shows that KDD Cup 99, the most used intrusion detection dataset at the time, had duplicate records and a distribution that inflated accuracy. Proposes NSL-KDD as a corrected version.',
      relation:
        "The paper cites NSL-KDD as a benchmark where XGBoost excels. This work shows the dataset itself shapes the result, the same warning BeeIA's synthetic data gave.",
      usage:
        'Sections 1 and 2.2 of the paper: limits of signature-based detection, XGBoost and benchmarks, and training data quality.',
    },
  },
  {
    id: 'wagner',
    source: 'article',
    cited: ['article'],
    kind: 'article',
    topics: ['cti'],
    year: 2019,
    authors: 'Thomas D. Wagner et al.',
    title: 'Cyber Threat Intelligence Sharing: Survey and Research Directions',
    venue: 'Computers & Security, v. 87, art. 101589',
    url: 'https://doi.org/10.1016/j.cose.2019.101589',
    doi: '10.1016/j.cose.2019.101589',
    abnt:
      'WAGNER, Thomas D. et al. Cyber threat intelligence sharing: survey and research directions. Computers & Security, v. 87, art. 101589, 2019. DOI: 10.1016/j.cose.2019.101589.',
    pt: {
      summary:
        'Revisão sobre compartilhamento de inteligência de ameaças: padrões como STIX e TAXII, plataformas como o MISP, confiança entre participantes, aspectos legais e direções de pesquisa.',
      relation: 'Mapeia o ecossistema por onde os dados do BeeIA poderiam circular, além do painel próprio.',
      usage: 'Seção 6.3 (c) do artigo, trabalhos futuros: exportação dos IoCs em STIX/TAXII para o MISP.',
    },
    en: {
      summary:
        'A survey on threat intelligence sharing: standards such as STIX and TAXII, platforms like MISP, trust between participants, legal aspects and research directions.',
      relation: "Maps the ecosystem BeeIA's data could flow into, beyond its own dashboard.",
      usage: 'Section 6.3 (c) of the paper, future work: exporting IoCs as STIX/TAXII to MISP.',
    },
  },

  // ─── Métodos do experimento ───────────────────────────────
  {
    id: 'breiman',
    source: 'methods',
    cited: ['article', 'banner'],
    kind: 'article',
    topics: ['ml'],
    year: 2001,
    authors: 'Leo Breiman',
    title: 'Random Forests',
    venue: 'Machine Learning, v. 45, n. 1, p. 5–32',
    url: 'https://doi.org/10.1023/A:1010933404324',
    doi: '10.1023/A:1010933404324',
    abnt: 'BREIMAN, Leo. Random forests. Machine Learning, v. 45, n. 1, p. 5-32, 2001. DOI: 10.1023/A:1010933404324.',
    pt: {
      summary:
        'Artigo que introduz o Random Forest: um conjunto de árvores de decisão treinadas em amostras bootstrap e subconjuntos aleatórios de features, combinadas por votação. Mostra que o erro converge à medida que se adicionam árvores e que o método resiste a overfitting.',
      relation:
        'É o modelo que o BeeIA usa em produção. Empatou com SVM e XGBoost (F1-macro 0,927 ± 0,006 em 30 execuções) e segue em produção por ser rápido, leve e interpretável (importância de features).',
      usage:
        'Seções 2.2 e 5.1 do artigo. RandomForestClassifier em ml/cowrie/train.py e ml/dionaea/train.py; o .joblib é carregado por backend/classifier.py numa instância t3.micro com 1 GiB de RAM.',
    },
    en: {
      summary:
        'The paper that introduced Random Forests: an ensemble of decision trees trained on bootstrap samples and random feature subsets, combined by voting. Shows the error converges as trees are added and the method resists overfitting.',
      relation:
        'The model BeeIA runs in production. It tied SVM and XGBoost (macro-F1 0.927 ± 0.006 over 30 runs) and stays in production for being fast, light and interpretable (feature importance).',
      usage:
        'Sections 2.2 and 5.1 of the paper. RandomForestClassifier in ml/cowrie/train.py and ml/dionaea/train.py; the .joblib is loaded by backend/classifier.py on a t3.micro with 1 GiB of RAM.',
    },
  },
  {
    id: 'chen',
    source: 'methods',
    cited: ['article', 'banner'],
    kind: 'conference',
    topics: ['ml'],
    year: 2016,
    authors: 'Tianqi Chen, Carlos Guestrin',
    title: 'XGBoost: A Scalable Tree Boosting System',
    venue: '22nd ACM SIGKDD International Conference on Knowledge Discovery and Data Mining (KDD), p. 785–794',
    url: 'https://arxiv.org/abs/1603.02754',
    doi: '10.1145/2939672.2939785',
    abnt:
      'CHEN, Tianqi; GUESTRIN, Carlos. XGBoost: a scalable tree boosting system. In: ACM SIGKDD INTERNATIONAL CONFERENCE ON KNOWLEDGE DISCOVERY AND DATA MINING, 22., 2016, San Francisco. Proceedings [...]. New York: ACM, 2016. p. 785-794. DOI: 10.1145/2939672.2939785.',
    pt: {
      summary:
        'Descreve o XGBoost: gradient boosting em que cada nova árvore corrige o erro residual das anteriores, com função de perda regularizada, tratamento de dados esparsos e otimizações de sistema que o tornaram dominante em competições de dados tabulares.',
      relation:
        'Um dos candidatos da comparação. Representa o estado da arte em dados tabulares e serve de linha de base exigente: mesmo assim empatou com o Random Forest e degradou junto com ele sob ambiguidade crescente (Gráfico 1 do artigo, Gráfico 3 do banner).',
      usage:
        'Seção 2.2 do artigo. Flag --model xgboost em ml/cowrie/train.py; avaliado na bateria de experimentos (ml/experiments/run_experiments.py).',
    },
    en: {
      summary:
        'Describes XGBoost: gradient boosting where each new tree fixes the residual error of the previous ones, with a regularized loss, sparse-data handling and system optimizations that made it dominant on tabular data competitions.',
      relation:
        'One of the candidates in the comparison. The state of the art on tabular data and a demanding baseline: still, it tied Random Forest and degraded alongside it as ambiguity grew (paper Chart 1, banner Chart 3).',
      usage:
        'Section 2.2 of the paper. --model xgboost flag in ml/cowrie/train.py; evaluated in the experiment suite (ml/experiments/run_experiments.py).',
    },
  },
  {
    id: 'cortes',
    source: 'methods',
    cited: ['article', 'banner'],
    kind: 'article',
    topics: ['ml'],
    year: 1995,
    authors: 'Corinna Cortes, Vladimir Vapnik',
    title: 'Support-Vector Networks',
    venue: 'Machine Learning, v. 20, n. 3, p. 273–297',
    url: 'https://doi.org/10.1007/BF00994018',
    doi: '10.1007/BF00994018',
    abnt:
      'CORTES, Corinna; VAPNIK, Vladimir. Support-vector networks. Machine Learning, v. 20, n. 3, p. 273-297, 1995. DOI: 10.1007/BF00994018.',
    pt: {
      summary:
        'Artigo fundador das máquinas de vetores de suporte (SVM): busca o hiperplano de margem máxima entre as classes, com margem suave para dados não separáveis e kernels para fronteiras não lineares.',
      relation:
        'Outro algoritmo comparado. Sem normalização, o SVM com kernel RBF ficava em ~0,85 de F1-macro; com o StandardScaler, empatou com Random Forest e XGBoost (0,927 ± 0,006).',
      usage:
        'Seções 2.2, 4.2 e 5.1 do artigo. SVC com kernel RBF em ml/cowrie/train.py, num pipeline com StandardScaler; o experimento sem normalização ficou registrado em ml/experiments/results.',
    },
    en: {
      summary:
        'The founding paper of support vector machines (SVM): finds the maximum-margin hyperplane between classes, with a soft margin for non-separable data and kernels for non-linear boundaries.',
      relation:
        'Another algorithm compared. Without scaling, the RBF-kernel SVM sat around 0.85 macro-F1; with StandardScaler, it tied Random Forest and XGBoost (0.927 ± 0.006).',
      usage:
        'Sections 2.2, 4.2 and 5.1 of the paper. RBF-kernel SVC in ml/cowrie/train.py, in a pipeline with StandardScaler; the unscaled run is kept in ml/experiments/results.',
    },
  },
  {
    id: 'pedregosa',
    source: 'methods',
    cited: ['article'],
    kind: 'article',
    topics: ['ml', 'tools'],
    year: 2011,
    authors: 'Fabian Pedregosa et al.',
    title: 'Scikit-learn: Machine Learning in Python',
    venue: 'Journal of Machine Learning Research, v. 12, p. 2825–2830',
    url: 'https://jmlr.org/papers/v12/pedregosa11a.html',
    abnt:
      'PEDREGOSA, Fabian et al. Scikit-learn: machine learning in Python. Journal of Machine Learning Research, v. 12, p. 2825-2830, 2011.',
    pt: {
      summary:
        'Apresenta a biblioteca scikit-learn: uma API consistente (fit/predict/transform) para classificação, regressão, pré-processamento, validação cruzada e seleção de modelos em Python.',
      relation:
        'É a ferramenta que viabiliza o experimento: os classificadores, a validação cruzada estratificada, a métrica F1-macro e o pipeline de pré-processamento vêm dela.',
      usage:
        'Seções 2.2 e 4.2 do artigo. RandomForestClassifier, SVC, StratifiedKFold, cross_val_score e StandardScaler em ml/*/train.py; o pipeline é serializado com joblib e carregado pelo backend.',
    },
    en: {
      summary:
        'Introduces scikit-learn: a consistent API (fit/predict/transform) for classification, regression, preprocessing, cross-validation and model selection in Python.',
      relation:
        'The tool that makes the experiment possible: the classifiers, stratified cross-validation, the macro-F1 metric and the preprocessing pipeline all come from it.',
      usage:
        'Sections 2.2 and 4.2 of the paper. RandomForestClassifier, SVC, StratifiedKFold, cross_val_score and StandardScaler in ml/*/train.py; the pipeline is saved with joblib and loaded by the backend.',
    },
  },
  {
    id: 'vaswani',
    source: 'methods',
    cited: ['article', 'banner'],
    kind: 'conference',
    topics: ['deep', 'llm'],
    year: 2017,
    authors: 'Ashish Vaswani et al.',
    title: 'Attention Is All You Need',
    venue: 'Advances in Neural Information Processing Systems 30 (NeurIPS), p. 5998–6008',
    url: 'https://arxiv.org/abs/1706.03762',
    abnt:
      'VASWANI, Ashish et al. Attention is all you need. In: CONFERENCE ON NEURAL INFORMATION PROCESSING SYSTEMS, 31., 2017, Long Beach. Advances in Neural Information Processing Systems 30. [S. l.]: Curran Associates, 2017. p. 5998-6008.',
    pt: {
      summary:
        'Apresenta o Transformer, arquitetura baseada só em atenção, sem recorrência. Base de praticamente todos os LLMs modernos.',
      relation:
        'Aparece duas vezes no BeeIA: como encoder de sequência comparado à LSTM no banner (empataram, mas o Transformer levou 3,3× mais tempo) e como base do LLM que escreve os relatórios.',
      usage:
        'Seção 2.4 do artigo. nn.TransformerEncoder em ml/sequence/train.py; e backend/llm.py, que usa o Claude Haiku 4.5 via API da Anthropic.',
    },
    en: {
      summary:
        'Introduces the Transformer, an attention-only architecture with no recurrence. The basis of virtually every modern LLM.',
      relation:
        'Shows up twice in BeeIA: as the sequence encoder compared to the LSTM on the banner (they tied, but the Transformer took 3.3× longer) and as the basis of the LLM that writes the reports.',
      usage:
        'Section 2.4 of the paper. nn.TransformerEncoder in ml/sequence/train.py; and backend/llm.py, which calls Claude Haiku 4.5 through the Anthropic API.',
    },
  },
  {
    id: 'hochreiter',
    source: 'methods',
    cited: ['banner'],
    kind: 'article',
    topics: ['deep'],
    year: 1997,
    authors: 'Sepp Hochreiter, Jürgen Schmidhuber',
    title: 'Long Short-Term Memory',
    venue: 'Neural Computation, v. 9, n. 8, p. 1735–1780',
    url: 'https://doi.org/10.1162/neco.1997.9.8.1735',
    doi: '10.1162/neco.1997.9.8.1735',
    abnt: 'HOCHREITER, Sepp; SCHMIDHUBER, Jürgen. Long short-term memory. Neural Computation, v. 9, n. 8, p. 1735-1780, 1997.',
    pt: {
      summary:
        'Introduz a LSTM, rede recorrente com células de memória e portões que controlam o que guardar e o que esquecer, resolvendo o desaparecimento do gradiente em sequências longas.',
      relation:
        'O TCC testou modelos de sequência sobre os eventos crus de cada sessão, sem features manuais. Ler a sequência crua com LSTM rendeu só 1,3 ponto percentual a mais que o Random Forest, a um custo de treino muito maior.',
      usage:
        'nn.LSTM em ml/sequence/train.py (dataset em ml/sequence/dataset.py). Resultado citado no banner ("O algoritmo é o que menos importa"); não entra na versão final do artigo.',
    },
    en: {
      summary:
        'Introduces the LSTM, a recurrent network with memory cells and gates that control what to keep and what to forget, solving vanishing gradients on long sequences.',
      relation:
        'The thesis tested sequence models on the raw events of each session, without hand-made features. Reading the raw sequence with an LSTM gained only 1.3 percentage points over Random Forest, at a much higher training cost.',
      usage:
        'nn.LSTM in ml/sequence/train.py (dataset in ml/sequence/dataset.py). Result quoted on the banner ("the algorithm matters least"); not part of the final paper.',
    },
  },

  // ─── Ferramentas ──────────────────────────────────────────
  {
    id: 'anthropic',
    source: 'tool',
    cited: ['article', 'banner'],
    kind: 'software',
    topics: ['tools', 'llm'],
    year: null,
    authors: 'Anthropic',
    title: 'Claude API Documentation',
    venue: 'docs.claude.com',
    url: 'https://docs.claude.com',
    abnt: 'ANTHROPIC. Claude API documentation. [S. l.], 2026. Disponível em: https://docs.claude.com. Acesso em: 8 nov. 2026.',
    pt: {
      summary: 'Documentação oficial da API do Claude: modelos, Messages API, limites de uso, preços e SDKs.',
      relation:
        'É a camada de LLM do BeeIA. O Claude Haiku 4.5 (claude-haiku-4-5) recebe as estatísticas já classificadas e devolve um relatório com perfil do atacante, técnicas usadas e recomendações de mitigação.',
      usage:
        'Seções 2.4, 4.5 e 5.3 do artigo. backend/llm.py chama a API pelo SDK anthropic com distribuição de tipos, IPs mais ativos, países, features médias e histórico; o relatório traz sumário executivo, análise técnica e recomendações priorizadas.',
    },
    en: {
      summary: 'Official Claude API docs: models, the Messages API, rate limits, pricing and SDKs.',
      relation:
        "BeeIA's LLM layer. Claude Haiku 4.5 (claude-haiku-4-5) takes the classified statistics and returns a report with attacker profile, techniques used and mitigation advice.",
      usage:
        'Sections 2.4, 4.5 and 5.3 of the paper. backend/llm.py calls the API through the anthropic SDK with type distribution, top IPs, countries, mean features and history; the report has an executive summary, technical analysis and prioritized recommendations.',
    },
  },
  {
    id: 'cowrie',
    source: 'tool',
    cited: ['article', 'banner'],
    kind: 'software',
    topics: ['tools', 'honeypots'],
    year: null,
    authors: 'Michel Oosterhof e contribuidores',
    title: 'Cowrie — SSH/Telnet Honeypot',
    venue: 'Software livre (BSD)',
    url: 'https://github.com/cowrie/cowrie',
    abnt: 'COWRIE. Cowrie SSH/Telnet honeypot. [S. l.], 2026. Disponível em: https://github.com/cowrie/cowrie. Acesso em: 8 nov. 2026.',
    pt: {
      summary:
        'Honeypot de média/alta interação que emula um shell Linux nos protocolos SSH e Telnet, registrando logins, comandos, downloads e sessões inteiras em JSON.',
      relation:
        'Fonte do primeiro classificador do BeeIA (4 classes: brute_force, recon, malware_download, command_injection). No tráfego real, 98,6% das 70.534 sessões foram classificadas como força bruta.',
      usage:
        'Seção 2.1 do artigo. Container na instância EC2 (docker-compose.yml), ocupando a porta 22; o backend/log_watcher.py agrupa os eventos por sessão, trata a rotação dos logs e extrai as 13 features em tempo real.',
    },
    en: {
      summary:
        'A medium/high-interaction honeypot that emulates a Linux shell over SSH and Telnet, logging logins, commands, downloads and full sessions as JSON.',
      relation:
        "Data source for BeeIA's first classifier (4 classes: brute_force, recon, malware_download, command_injection). On real traffic, 98.6% of 70,534 sessions were classified as brute force.",
      usage:
        'Section 2.1 of the paper. Container on the EC2 instance (docker-compose.yml), owning port 22; backend/log_watcher.py groups events by session, handles log rotation and extracts the 13 features in real time.',
    },
  },
  {
    id: 'dionaea',
    source: 'tool',
    cited: ['article', 'banner'],
    kind: 'software',
    topics: ['tools', 'honeypots'],
    year: null,
    authors: 'DinoTools e contribuidores',
    title: 'Dionaea — Malware Capture Honeypot',
    venue: 'Software livre (GPL)',
    url: 'https://github.com/DinoTools/dionaea',
    abnt: 'DIONAEA. Dionaea honeypot. [S. l.], 2026. Disponível em: https://github.com/DinoTools/dionaea. Acesso em: 8 nov. 2026.',
    pt: {
      summary:
        'Honeypot de baixa/média interação que emula SMB, MSSQL, MySQL, FTP, HTTP e outros serviços explorados por worms e botnets, com emulação de shellcode para capturar binários.',
      relation:
        'Gerou o principal resultado do TCC: 112.364 eventos de 1.576 IPs em 14 dias derrubaram o modelo treinado em dados sintéticos e serviram para retreiná-lo com tráfego real.',
      usage:
        'Seções 2.1 e 5.5 do artigo. backend/dionaea_classifier.py e ml/dionaea/train_real.py, com as 7 características que o backend calcula ao vivo. A tentativa de exploração ainda tem F1 de 0,333 e pede características de DCERPC.',
    },
    en: {
      summary:
        'A low/medium-interaction honeypot that emulates SMB, MSSQL, MySQL, FTP, HTTP and other services abused by worms and botnets, with shellcode emulation to capture binaries.',
      relation:
        'Produced the main result: 112,364 events from 1,576 IPs over 14 days broke the synthetic-trained model and were used to retrain it on real traffic.',
      usage:
        'Sections 2.1 and 5.5 of the paper. backend/dionaea_classifier.py and ml/dionaea/train_real.py, using the 7 features the backend computes live. Exploit attempts still score F1 0.333 and need DCERPC features.',
    },
  },
  {
    id: 'tpot',
    source: 'tool',
    cited: ['article'],
    kind: 'software',
    topics: ['tools', 'honeypots'],
    year: null,
    authors: 'Telekom Security',
    title: 'T-Pot CE — The All In One Honeypot Platform',
    venue: 'Software livre (GPL-3.0)',
    url: 'https://github.com/telekom-security/tpotce',
    abnt:
      'TELEKOM SECURITY. T-Pot: the all in one multi honeypot platform. [S. l.], 2026. Disponível em: https://github.com/telekom-security/tpotce. Acesso em: 8 nov. 2026.',
    pt: {
      summary:
        'Distribuição que reúne dezenas de honeypots em containers Docker, com volumes compartilhados, Nginx e painel centralizado.',
      relation:
        'O repositório do BeeIA é um derivado limpo do T-Pot CE: herda a estrutura de containers e permite plugar outros honeypots seguindo o padrão usado no Dionaea.',
      usage: 'Seções 2.1 e 4.1 do artigo. docker-compose.yml no formato T-Pot, tpotinit, Nginx e variáveis TPOT_* do .env.',
    },
    en: {
      summary:
        'A distribution bundling dozens of honeypots in Docker containers, with shared volumes, Nginx and a central dashboard.',
      relation:
        "BeeIA's repository is a clean derivative of T-Pot CE: it inherits the container layout and lets other honeypots plug in following the Dionaea pattern.",
      usage: 'Sections 2.1 and 4.1 of the paper. T-Pot style docker-compose.yml, tpotinit, Nginx and the TPOT_* variables in .env.',
    },
  },

  // ─── Leituras complementares ──────────────────────────────
  {
    id: 'cohen',
    source: 'extra',
    cited: [],
    kind: 'article',
    topics: ['eval'],
    year: 1960,
    authors: 'Jacob Cohen',
    title: 'A Coefficient of Agreement for Nominal Scales',
    venue: 'Educational and Psychological Measurement, v. 20, n. 1, p. 37–46',
    url: 'https://doi.org/10.1177/001316446002000104',
    doi: '10.1177/001316446002000104',
    abnt:
      'COHEN, Jacob. A coefficient of agreement for nominal scales. Educational and Psychological Measurement, v. 20, n. 1, p. 37-46, 1960. DOI: 10.1177/001316446002000104.',
    pt: {
      summary:
        'Define o kappa, que mede quanto dois avaliadores concordam além do que concordariam por acaso: κ = (pₒ − pₑ)/(1 − pₑ).',
      relation:
        'É a medida usada para saber se o gabarito humano do BeeIA é confiável: κ = 0,82 no Cowrie (forte) e 0,29 no Dionaea (fraca).',
      usage:
        'Apuração da revisão cega de 200 sessões (data_pipeline/avaliar_amostra.py). Fórmula e números explicados em mirondev.com/beeia, seção 8.',
    },
    en: {
      summary:
        'Defines kappa, which measures how much two raters agree beyond what chance alone would produce: κ = (pₒ − pₑ)/(1 − pₑ).',
      relation:
        "The measure used to tell whether BeeIA's human gold standard is reliable: κ = 0.82 for Cowrie (strong) and 0.29 for Dionaea (weak).",
      usage:
        'Scoring of the blind review of 200 sessions (data_pipeline/avaliar_amostra.py). Formula and numbers explained at mirondev.com/beeia, section 8.',
    },
  },
  {
    id: 'tobin',
    source: 'extra',
    cited: [],
    kind: 'conference',
    topics: ['eval', 'deep'],
    year: 2017,
    authors: 'Josh Tobin et al.',
    title: 'Domain Randomization for Transferring Deep Neural Networks from Simulation to the Real World',
    venue: 'IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)',
    url: 'https://arxiv.org/abs/1703.06907',
    abnt:
      'TOBIN, Josh et al. Domain randomization for transferring deep neural networks from simulation to the real world. In: IEEE/RSJ INTERNATIONAL CONFERENCE ON INTELLIGENT ROBOTS AND SYSTEMS (IROS), 2017. Proceedings [...]. IEEE, 2017.',
    pt: {
      summary:
        'Vem da robótica: em vez de tornar a simulação perfeita, randomiza o máximo possível do ambiente simulado para que o mundo real pareça "só mais uma variação" e o modelo generalize.',
      relation:
        'É a mesma ideia da ambiguidade controlada do gerador sintético do BeeIA e do problema que ela tenta atacar: o gap simulação × realidade.',
      usage:
        'Parâmetro --noise em data_pipeline/build_dataset.py (noise ∈ [0,1]); o Gráfico 1 do artigo (Gráfico 3 do banner) mostra o F1-macro caindo de 1,00 para ~0,89 conforme a ambiguidade cresce.',
    },
    en: {
      summary:
        'From robotics: instead of making the simulation perfect, randomize as much of the simulated environment as possible so the real world looks like "just another variation" and the model generalizes.',
      relation:
        "BeeIA's controlled-ambiguity synthetic generator and the problem it targets: the simulation vs. reality gap.",
      usage:
        '--noise parameter in data_pipeline/build_dataset.py (noise ∈ [0,1]); paper Chart 1 (banner Chart 3) shows macro-F1 dropping from 1.00 to ~0.89 as ambiguity grows.',
    },
  },
  {
    id: 'wickham',
    source: 'extra',
    cited: [],
    kind: 'book',
    topics: ['data'],
    year: 2016,
    authors: 'Hadley Wickham',
    title: 'Data analysis. In: ggplot2: Elegant Graphics for Data Analysis',
    venue: 'Springer, p. 189–201',
    url: 'https://doi.org/10.1007/978-3-319-24277-4',
    doi: '10.1007/978-3-319-24277-4',
    abnt:
      'WICKHAM, Hadley. Data analysis. In: WICKHAM, Hadley. ggplot2: elegant graphics for data analysis. Cham: Springer, 2016. p. 189-201.',
    pt: {
      summary:
        'Capítulo sobre o fluxo de análise: organizar dados no formato tidy (uma observação por linha, uma variável por coluna), transformar, agregar e visualizar para responder perguntas.',
      relation:
        'O pipeline do BeeIA faz exatamente isso: transforma logs JSON brutos em uma tabela com uma sessão por linha e uma feature por coluna.',
      usage:
        'Citada no artigo do TCC1. Inspira a extração de features (data_pipeline/extract_features.py) e os gráficos de coleta (data_pipeline/grafico_coleta.py).',
    },
    en: {
      summary:
        'Chapter on the analysis workflow: shaping data as tidy (one observation per row, one variable per column), then transforming, aggregating and visualizing to answer questions.',
      relation:
        "That is exactly BeeIA's pipeline: raw JSON logs become a table with one session per row and one feature per column.",
      usage:
        'Cited in the TCC1 paper. Inspires feature extraction (data_pipeline/extract_features.py) and the collection charts (data_pipeline/grafico_coleta.py).',
    },
  },
  {
    id: 'zhang',
    source: 'extra',
    cited: [],
    kind: 'conference',
    topics: ['honeypots'],
    year: 2019,
    authors: 'Y. Zhang, X. Yuan, N.-F. Tzeng',
    title: 'Pseudo-Honeypot: Toward Efficient and Scalable Spam Sniffer',
    venue: '49th IEEE/IFIP International Conference on Dependable Systems and Networks (DSN), p. 435–446',
    url: scholar('Pseudo-Honeypot: Toward Efficient and Scalable Spam Sniffer'),
    abnt:
      'ZHANG, Y.; YUAN, X.; TZENG, N.-F. Pseudo-Honeypot: toward efficient and scalable spam sniffer. In: INTERNATIONAL CONFERENCE ON DEPENDABLE SYSTEMS AND NETWORKS (DSN), 49., 2019. Proceedings [...]. IEEE, 2019. p. 435-446.',
    pt: {
      summary:
        'Propõe o "pseudo-honeypot": em vez de criar iscas do zero, aproveita contas e recursos reais com características atraentes para capturar spammers em escala, com menor custo e maior volume de amostras.',
      relation:
        'Discute o mesmo dilema do BeeIA: como coletar dados de ataque em volume suficiente para treinar modelos sem perder realismo.',
      usage: 'Citada no artigo do TCC1, como exemplo de honeypot aplicado à coleta de dados em larga escala.',
    },
    en: {
      summary:
        'Proposes the "pseudo-honeypot": instead of building decoys from scratch, it leverages real accounts and resources with attractive traits to catch spammers at scale, at lower cost and with more samples.',
      relation:
        'Tackles the same dilemma as BeeIA: how to collect enough attack data to train models without losing realism.',
      usage: 'Cited in the TCC1 paper, as an example of honeypots used for large-scale data collection.',
    },
  },
];

export const refsUi = {
  pt: {
    pageTitle: 'Referências',
    tag: 'TCC · BeeIA · IESB 2026',
    title: 'Referências do BeeIA',
    lead:
      'Tudo que embasou o trabalho, com o que cada obra diz, por que ela importa para o projeto e onde ela aparece no código. Reúne as 29 referências do artigo, os métodos citados no banner e leituras complementares que dialogam com os resultados.',
    qr: 'Chegou pelo QR code do banner? Esta é a lista completa.',
    advisor: 'Orientação',
    pdf: 'Baixar caderno (PDF)',
    repo: 'Repositório',
    project: 'Ver projeto',
    inside: 'Cálculos e resultados',
    stats: { total: 'referências', article: 'no artigo', banner: 'no banner', extra: 'complementares' },
    search: 'Buscar por título, autor ou assunto…',
    searchLabel: 'Buscar referência',
    topicLabel: 'Filtrar por assunto',
    sourceLabel: 'Filtrar por origem',
    topics: {
      all: 'Todos',
      honeypots: 'Honeypots',
      ml: 'Machine Learning',
      deep: 'Deep Learning',
      llm: 'LLMs',
      eval: 'Avaliação & SOC',
      cti: 'Inteligência de ameaças',
      networks: 'Redes & sistemas',
      data: 'Dados',
      tools: 'Ferramentas',
    },
    sources: {
      all: 'Todas',
      article: 'Citadas no artigo',
      banner: 'Citadas no banner',
      extra: 'Complementares',
    },
    cites: { article: 'Artigo', banner: 'Banner', extra: 'Complementar' },
    sections: {
      article: {
        title: 'Fundamentos e trabalhos relacionados',
        sub: 'Referencial teórico do artigo: honeypots, aprendizado de máquina, LLMs, avaliação e inteligência de ameaças.',
      },
      methods: {
        title: 'Métodos do experimento',
        sub: 'Os artigos originais dos modelos comparados (Random Forest, SVM, XGBoost, LSTM e Transformer) e da biblioteca usada.',
      },
      tool: {
        title: 'Ferramentas',
        sub: 'Os softwares e serviços sobre os quais o sistema foi construído.',
      },
      extra: {
        title: 'Leituras complementares',
        sub: 'Não estão na versão final do artigo nem no banner, mas explicam ou aprofundam o que o BeeIA encontrou.',
      },
    },
    kinds: {
      book: 'Livro',
      article: 'Artigo',
      conference: 'Conferência',
      report: 'Relatório técnico',
      software: 'Software',
      framework: 'Framework',
    },
    summary: 'Do que trata',
    relation: 'Relação com o BeeIA',
    usage: 'Como é usado',
    cite: 'Referência ABNT',
    copy: 'Copiar',
    copied: 'Copiado!',
    open: 'Acessar',
    empty: 'Nenhuma referência encontrada com esses filtros.',
    clear: 'Limpar filtros',
    citeTcc: 'Como citar o BeeIA',
    citeTccSub: 'Formato ABNT (NBR 6023) para trabalhos acadêmicos.',
    note: 'As referências ABNT seguem a lista do artigo. Os links levam à página da obra (DOI, editora ou arXiv); livros sem página aberta apontam para uma busca no Google Livros.',
  },
  en: {
    pageTitle: 'References',
    tag: 'Capstone · BeeIA · IESB 2026',
    title: 'BeeIA references',
    lead:
      'Everything behind the thesis: what each work says, why it matters to the project and where it shows up in the code. Brings together the 29 paper references, the methods named on the banner and further reading that speaks to the results.',
    qr: 'Came from the banner QR code? This is the full list.',
    advisor: 'Advisor',
    pdf: 'Download booklet (PDF)',
    repo: 'Repository',
    project: 'See project',
    inside: 'Math and results',
    stats: { total: 'references', article: 'in the paper', banner: 'on the banner', extra: 'further reading' },
    search: 'Search by title, author or topic…',
    searchLabel: 'Search references',
    topicLabel: 'Filter by topic',
    sourceLabel: 'Filter by source',
    topics: {
      all: 'All',
      honeypots: 'Honeypots',
      ml: 'Machine Learning',
      deep: 'Deep Learning',
      llm: 'LLMs',
      eval: 'Evaluation & SOC',
      cti: 'Threat intelligence',
      networks: 'Networks & systems',
      data: 'Data',
      tools: 'Tools',
    },
    sources: {
      all: 'All',
      article: 'Cited in the paper',
      banner: 'On the banner',
      extra: 'Further reading',
    },
    cites: { article: 'Paper', banner: 'Banner', extra: 'Further reading' },
    sections: {
      article: {
        title: 'Theory and related work',
        sub: 'The paper’s theoretical background: honeypots, machine learning, LLMs, evaluation and threat intelligence.',
      },
      methods: {
        title: 'Experiment methods',
        sub: 'The original papers of the compared models (Random Forest, SVM, XGBoost, LSTM and Transformer) and of the library used.',
      },
      tool: {
        title: 'Tools',
        sub: 'The software and services the system was built on.',
      },
      extra: {
        title: 'Further reading',
        sub: 'Not in the final paper or on the banner, but they explain or deepen what BeeIA found.',
      },
    },
    kinds: {
      book: 'Book',
      article: 'Journal',
      conference: 'Conference',
      report: 'Technical report',
      software: 'Software',
      framework: 'Framework',
    },
    summary: 'What it covers',
    relation: 'Link to BeeIA',
    usage: 'How it is used',
    cite: 'ABNT citation',
    copy: 'Copy',
    copied: 'Copied!',
    open: 'Open',
    empty: 'No reference matches these filters.',
    clear: 'Clear filters',
    citeTcc: 'How to cite BeeIA',
    citeTccSub: 'ABNT format (NBR 6023), the Brazilian academic standard.',
    note: 'ABNT entries follow the paper’s reference list. Links go to the work page (DOI, publisher or arXiv); books without an open page point to a Google Books search.',
  },
};
