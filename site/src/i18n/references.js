// Referências do TCC BeeIA (rota /referencias, alvo do QR code do banner).
// Fontes: artigo TCC1 (Docs/TCC_SENDLER), caderno de referências (public/referencias.pdf)
// e banner. As "complementares" não estão no artigo: são leituras que dialogam com
// os resultados do TCC2 (gap sintético × real, LSTM/Transformer, fadiga de alertas).

const scholar = (q) => `https://scholar.google.com/scholar?q=${encodeURIComponent(q)}`;
const books = (q) => `https://www.google.com/search?tbm=bks&q=${encodeURIComponent(q)}`;

export const tcc = {
  title: 'BeeIA: Análise de Ameaças em Sistemas Ciber-Físicos Usando Honeypots e Inteligência Artificial',
  authors: 'Caio Silveira Guimarães Souza · Mayron Malaquias Oliveira',
  advisor: 'Prof. Pablo Coelho Ferreira, MsC',
  school: 'Centro Universitário IESB — Engenharia da Computação / Ciência da Computação — 2026',
  repo: 'https://github.com/Mayronmalaquias/tpotce-TCC',
  pdf: '/referencias.pdf',
  abnt:
    'SOUZA, Caio Silveira Guimarães; OLIVEIRA, Mayron Malaquias. BeeIA: análise de ameaças em sistemas ciber-físicos usando honeypots e inteligência artificial. 2026. Trabalho de Conclusão de Curso (Engenharia da Computação / Ciência da Computação) — Centro Universitário IESB, Brasília, 2026.',
};

// source: 'article' = citada no artigo e no caderno PDF; 'banner' = citada no banner;
// 'extra' = leitura complementar; 'tool' = software usado no sistema.
export const references = [
  // ─── Citadas no artigo ────────────────────────────────────
  {
    id: 'spitzner',
    source: 'article',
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
        'Seção 2.1 do artigo. Justifica a escolha do Cowrie (média/alta interação, SSH/Telnet) e do Dionaea (baixa/média interação, captura de malware) e o isolamento em containers.',
    },
    en: {
      summary:
        'The book that defined the honeypot concept: a resource whose value lies in being probed, attacked or compromised. Covers the low/medium/high interaction taxonomy, advantages over traditional IDS and the legal and operational risks of running an exposed decoy.',
      relation:
        'The theoretical foundation of the whole project. The premise that "a honeypot has no legitimate traffic, so every interaction is hostile" is what lets BeeIA label data with very few false positives.',
      usage:
        'Section 2.1 of the paper. Justifies picking Cowrie (medium/high interaction, SSH/Telnet) and Dionaea (low/medium interaction, malware capture) and isolating them in containers.',
    },
  },
  {
    id: 'alpaydin',
    source: 'article',
    kind: 'book',
    topics: ['ml'],
    year: 2021,
    authors: 'Ethem Alpaydin',
    title: 'Machine Learning (revised and updated edition)',
    venue: 'MIT Press — Essential Knowledge Series',
    url: 'https://mitpress.mit.edu/9780262542524/machine-learning/',
    abnt: 'ALPAYDIN, Ethem. Machine learning. Cambridge: MIT Press, 2021.',
    pt: {
      summary:
        'Introdução conceitual ao aprendizado de máquina: aprendizado supervisionado e não supervisionado, generalização, overfitting, avaliação de modelos e o papel dos dados na qualidade do resultado.',
      relation:
        'Sustenta a decisão de tratar a classificação de sessões como um problema supervisionado: os padrões de ataque podem ser rotulados previamente a partir do comportamento observado.',
      usage:
        'Seção 2.2 do artigo. Embasa a comparação entre Random Forest, SVM e XGBoost e a seleção do modelo por F1-macro com validação cruzada (ml/cowrie/train.py, ml/dionaea/train.py).',
    },
    en: {
      summary:
        'A conceptual introduction to machine learning: supervised vs. unsupervised learning, generalization, overfitting, model evaluation and how data quality drives results.',
      relation:
        'Supports framing session classification as a supervised problem: attack patterns can be labeled upfront from observed behavior.',
      usage:
        'Section 2.2 of the paper. Grounds the Random Forest vs. SVM vs. XGBoost comparison and model selection by cross-validated macro-F1 (ml/cowrie/train.py, ml/dionaea/train.py).',
    },
  },
  {
    id: 'huang',
    source: 'article',
    kind: 'article',
    topics: ['honeypots', 'ml'],
    year: 2019,
    authors: 'Cheng Huang et al.',
    title: 'Automatic Identification of Honeypot Server Using Machine Learning Techniques',
    venue: 'Security and Communication Networks, v. 2019, art. 2627608',
    url: 'https://doi.org/10.1155/2019/2627608',
    doi: '10.1155/2019/2627608',
    abnt:
      'HUANG, Cheng et al. Automatic identification of honeypot server using machine learning techniques. Security and Communication Networks, v. 2019, p. 2627608, 2019.',
    pt: {
      summary:
        'Mostra o outro lado da moeda: como um atacante pode usar aprendizado de máquina sobre características de rede e de serviço para identificar automaticamente se um servidor é um honeypot.',
      relation:
        'Lembra que honeypots podem ser detectados (fingerprinting). Isso ajuda a explicar por que o tráfego real capturado pelo BeeIA é dominado por bots automatizados e tem pouca interação profunda.',
      usage:
        'Referencial do artigo. Motiva cuidados de configuração dos honeypots e entra na discussão sobre o viés do tráfego real em relação ao sintético.',
    },
    en: {
      summary:
        'Shows the other side of the coin: how an attacker can apply machine learning to network and service features to automatically tell whether a server is a honeypot.',
      relation:
        'A reminder that honeypots can be fingerprinted. It helps explain why the real traffic captured by BeeIA is dominated by automated bots with little deep interaction.',
      usage:
        'Related work in the paper. Motivates careful honeypot configuration and feeds the discussion on how real traffic differs from synthetic traffic.',
    },
  },
  {
    id: 'zhang',
    source: 'article',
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
      usage:
        'Referencial do artigo, como exemplo de honeypot aplicado à coleta de dados para detecção automatizada em larga escala.',
    },
    en: {
      summary:
        'Proposes the "pseudo-honeypot": instead of building decoys from scratch, it leverages real accounts and resources with attractive traits to catch spammers at scale, at lower cost and with more samples.',
      relation:
        'Tackles the same dilemma as BeeIA: how to collect enough attack data to train models without losing realism.',
      usage:
        'Related work in the paper, as an example of honeypots used for large-scale data collection for automated detection.',
    },
  },
  {
    id: 'tanenbaum',
    source: 'article',
    kind: 'book',
    topics: ['networks'],
    year: 2021,
    authors: 'Andrew S. Tanenbaum, Nick Feamster, David Wetherall',
    title: 'Redes de Computadores (6ª edição)',
    venue: 'Pearson',
    url: books('Tanenbaum Redes de Computadores 6ª edição'),
    abnt: 'TANENBAUM, Andrew S.; FEAMSTER, Nick; WETHERALL, David. Redes de computadores. 6. ed. São Paulo: Pearson, 2021.',
    pt: {
      summary:
        'Referência clássica de redes: camadas, TCP/IP, portas e serviços, segurança de rede, firewalls e protocolos de aplicação como SSH, FTP e HTTP.',
      relation:
        'Dá o vocabulário para entender o que os honeypots emulam (SSH, Telnet, SMB, FTP, MSSQL, MQTT) e o que significa um port scan ou uma sondagem de serviço.',
      usage:
        'Base para as features de rede (portas distintas, intervalos entre conexões) e para o bloqueio automático de IPs via iptables no backend (backend/firewall.py).',
    },
    en: {
      summary:
        'The classic networking reference: layers, TCP/IP, ports and services, network security, firewalls and application protocols like SSH, FTP and HTTP.',
      relation:
        'Provides the vocabulary for what the honeypots emulate (SSH, Telnet, SMB, FTP, MSSQL, MQTT) and what a port scan or service probe actually is.',
      usage:
        'Basis for the network features (distinct ports, inter-connection intervals) and for the automatic IP blocking through iptables in the backend (backend/firewall.py).',
    },
  },
  {
    id: 'kurose',
    source: 'article',
    kind: 'book',
    topics: ['networks'],
    year: null,
    authors: 'James F. Kurose, Keith W. Ross',
    title: 'Redes de Computadores e a Internet: Uma Abordagem Top-Down',
    venue: 'Pearson',
    url: books('Kurose Ross Redes de Computadores e a Internet uma abordagem top-down'),
    abnt: 'KUROSE, James F.; ROSS, Keith W. Redes de computadores e a Internet: uma abordagem top-down. São Paulo: Pearson.',
    pt: {
      summary:
        'Ensina redes de cima para baixo, partindo da camada de aplicação até a física. Cobre sockets, TCP/UDP, DNS, segurança e gerenciamento de redes.',
      relation:
        'Complementa o Tanenbaum na visão de aplicação: ajuda a interpretar sessões SSH, tentativas de login e downloads via wget/curl como fluxos de protocolo.',
      usage:
        'Citada no artigo como apoio para a modelagem das sessões e para a arquitetura de rede do ambiente (honeypots expostos, backend e dashboard isolados).',
    },
    en: {
      summary:
        'Teaches networking top-down, from the application layer to the physical one. Covers sockets, TCP/UDP, DNS, security and network management.',
      relation:
        'Complements Tanenbaum from the application side: helps read SSH sessions, login attempts and wget/curl downloads as protocol flows.',
      usage:
        'Cited in the paper to support session modeling and the network layout (exposed honeypots, isolated backend and dashboard).',
    },
  },
  {
    id: 'wickham',
    source: 'article',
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
        'Inspira a etapa de extração de features (data_pipeline/extract_features.py) e a geração das figuras de resultados e de coleta (data_pipeline/grafico_coleta.py).',
    },
    en: {
      summary:
        'Chapter on the analysis workflow: shaping data as tidy (one observation per row, one variable per column), then transforming, aggregating and visualizing to answer questions.',
      relation:
        "That is exactly BeeIA's pipeline: raw JSON logs become a table with one session per row and one feature per column.",
      usage:
        'Inspires the feature extraction step (data_pipeline/extract_features.py) and the results and collection charts (data_pipeline/grafico_coleta.py).',
    },
  },

  // ─── Citadas no banner ────────────────────────────────────
  {
    id: 'breiman',
    source: 'banner',
    kind: 'article',
    topics: ['ml'],
    year: 2001,
    authors: 'Leo Breiman',
    title: 'Random Forests',
    venue: 'Machine Learning, v. 45, n. 1, p. 5–32',
    url: 'https://doi.org/10.1023/A:1010933404324',
    doi: '10.1023/A:1010933404324',
    abnt: 'BREIMAN, Leo. Random forests. Machine Learning, v. 45, n. 1, p. 5-32, 2001.',
    pt: {
      summary:
        'Artigo que introduz o Random Forest: um conjunto de árvores de decisão treinadas em amostras bootstrap e subconjuntos aleatórios de features, combinadas por votação. Mostra que o erro converge à medida que se adicionam árvores e que o método resiste a overfitting.',
      relation:
        'É o modelo que o BeeIA usa em produção. Empatou com SVM e XGBoost em qualidade, mas é rápido, leve e interpretável (importância de features).',
      usage:
        'RandomForestClassifier em ml/cowrie/train.py e ml/dionaea/train.py; o .joblib é carregado por backend/classifier.py numa instância t3.micro com 1 GiB de RAM.',
    },
    en: {
      summary:
        'The paper that introduced Random Forests: an ensemble of decision trees trained on bootstrap samples and random feature subsets, combined by voting. Shows the error converges as trees are added and the method resists overfitting.',
      relation:
        'The model BeeIA runs in production. It tied SVM and XGBoost on quality but is fast, light and interpretable (feature importance).',
      usage:
        'RandomForestClassifier in ml/cowrie/train.py and ml/dionaea/train.py; the .joblib is loaded by backend/classifier.py on a t3.micro with 1 GiB of RAM.',
    },
  },
  {
    id: 'chen',
    source: 'banner',
    kind: 'conference',
    topics: ['ml'],
    year: 2016,
    authors: 'Tianqi Chen, Carlos Guestrin',
    title: 'XGBoost: A Scalable Tree Boosting System',
    venue: '22nd ACM SIGKDD International Conference on Knowledge Discovery and Data Mining (KDD)',
    url: 'https://arxiv.org/abs/1603.02754',
    doi: '10.1145/2939672.2939785',
    abnt:
      'CHEN, Tianqi; GUESTRIN, Carlos. XGBoost: a scalable tree boosting system. In: ACM SIGKDD INTERNATIONAL CONFERENCE ON KNOWLEDGE DISCOVERY AND DATA MINING, 22., 2016, San Francisco. Proceedings [...]. New York: ACM, 2016. p. 785-794.',
    pt: {
      summary:
        'Descreve o XGBoost: gradient boosting em que cada nova árvore corrige o erro residual das anteriores, com função de perda regularizada, tratamento de dados esparsos e otimizações de sistema que o tornaram dominante em competições de dados tabulares.',
      relation:
        'Um dos três candidatos da comparação. Representa o estado da arte em dados tabulares e serve de linha de base exigente para o Random Forest.',
      usage:
        'Flag --model xgboost em ml/cowrie/train.py; avaliado na bateria de experimentos (ml/experiments/run_experiments.py).',
    },
    en: {
      summary:
        'Describes XGBoost: gradient boosting where each new tree fixes the residual error of the previous ones, with a regularized loss, sparse-data handling and system optimizations that made it dominant on tabular data competitions.',
      relation:
        'One of the three candidates in the comparison. Represents the state of the art on tabular data and is a demanding baseline for Random Forest.',
      usage:
        '--model xgboost flag in ml/cowrie/train.py; evaluated in the experiment suite (ml/experiments/run_experiments.py).',
    },
  },
  {
    id: 'cortes',
    source: 'banner',
    kind: 'article',
    topics: ['ml'],
    year: 1995,
    authors: 'Corinna Cortes, Vladimir Vapnik',
    title: 'Support-Vector Networks',
    venue: 'Machine Learning, v. 20, n. 3, p. 273–297',
    url: 'https://doi.org/10.1007/BF00994018',
    doi: '10.1007/BF00994018',
    abnt: 'CORTES, Corinna; VAPNIK, Vladimir. Support-vector networks. Machine Learning, v. 20, n. 3, p. 273-297, 1995.',
    pt: {
      summary:
        'Artigo fundador das máquinas de vetores de suporte (SVM): busca o hiperplano de margem máxima entre as classes, com margem suave para dados não separáveis e kernels para fronteiras não lineares.',
      relation:
        'Terceiro algoritmo comparado. O BeeIA mostrou na prática que, sem normalização, o SVM com kernel RBF perde desempenho em features com escalas e limiares muito diferentes.',
      usage:
        'SVC com kernel RBF em ml/cowrie/train.py, dentro de um pipeline com StandardScaler; o experimento sem normalização ficou registrado em ml/experiments/results.',
    },
    en: {
      summary:
        'The founding paper of support vector machines (SVM): finds the maximum-margin hyperplane between classes, with a soft margin for non-separable data and kernels for non-linear boundaries.',
      relation:
        'The third algorithm compared. BeeIA showed in practice that, without scaling, an RBF-kernel SVM underperforms on features with very different scales and thresholds.',
      usage:
        'RBF-kernel SVC in ml/cowrie/train.py, inside a pipeline with StandardScaler; the unscaled run is kept in ml/experiments/results.',
    },
  },
  {
    id: 'pedregosa',
    source: 'banner',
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
        'É a ferramenta que viabiliza o experimento: os três classificadores, a validação cruzada estratificada e o pipeline de pré-processamento vêm dela.',
      usage:
        'RandomForestClassifier, SVC, StratifiedKFold, cross_val_score e StandardScaler em ml/*/train.py; o pipeline completo é serializado com joblib e carregado pelo backend.',
    },
    en: {
      summary:
        'Introduces scikit-learn: a consistent API (fit/predict/transform) for classification, regression, preprocessing, cross-validation and model selection in Python.',
      relation:
        'The tool that makes the experiment possible: the three classifiers, stratified cross-validation and the preprocessing pipeline all come from it.',
      usage:
        'RandomForestClassifier, SVC, StratifiedKFold, cross_val_score and StandardScaler in ml/*/train.py; the full pipeline is saved with joblib and loaded by the backend.',
    },
  },

  // ─── Leituras complementares ──────────────────────────────
  {
    id: 'sommer',
    source: 'extra',
    kind: 'conference',
    topics: ['eval', 'ml'],
    year: 2010,
    authors: 'Robin Sommer, Vern Paxson',
    title: 'Outside the Closed World: On Using Machine Learning for Network Intrusion Detection',
    venue: 'IEEE Symposium on Security and Privacy (S&P)',
    url: 'https://doi.org/10.1109/SP.2010.25',
    doi: '10.1109/SP.2010.25',
    abnt:
      'SOMMER, Robin; PAXSON, Vern. Outside the closed world: on using machine learning for network intrusion detection. In: IEEE SYMPOSIUM ON SECURITY AND PRIVACY, 2010, Oakland. Proceedings [...]. IEEE, 2010. p. 305-316.',
    pt: {
      summary:
        'Artigo clássico que explica por que modelos de detecção de intrusão que brilham em laboratório raramente funcionam em redes reais: alto custo de erro, tráfego muito diverso, falta de dados representativos e dificuldade de avaliar.',
      relation:
        'Antecipa o achado central do TCC2: o modelo com F1 = 1,00 em dados sintéticos colapsou no tráfego real (99,2% das sessões numa só classe).',
      usage:
        'Leitura recomendada para a discussão do gap sintético × real (Seção 5.6 do artigo consolidado) e para defender a importância de rotular dados reais.',
    },
    en: {
      summary:
        'The classic paper on why intrusion detection models that shine in the lab rarely work on real networks: high cost of errors, highly diverse traffic, lack of representative data and hard evaluation.',
      relation:
        'Anticipates the core TCC2 finding: the model with F1 = 1.00 on synthetic data collapsed on real traffic (99.2% of sessions in a single class).',
      usage:
        'Recommended for the synthetic vs. real gap discussion (Section 5.6 of the consolidated paper) and to argue for labeling real data.',
    },
  },
  {
    id: 'arp',
    source: 'extra',
    kind: 'conference',
    topics: ['eval', 'ml'],
    year: 2022,
    authors: 'Daniel Arp et al.',
    title: "Dos and Don'ts of Machine Learning in Computer Security",
    venue: '31st USENIX Security Symposium',
    url: 'https://arxiv.org/abs/2010.09470',
    abnt:
      "ARP, Daniel et al. Dos and don'ts of machine learning in computer security. In: USENIX SECURITY SYMPOSIUM, 31., 2022, Boston. Proceedings [...]. USENIX Association, 2022.",
    pt: {
      summary:
        'Levanta dez armadilhas recorrentes em trabalhos de ML para segurança, como viés de amostragem, rótulos imprecisos, vazamento de dados, avaliação só em laboratório e linhas de base fracas, e mostra como cada uma infla resultados.',
      relation:
        'Funciona como checklist para o BeeIA: o dataset sintético é um caso de viés de amostragem, e as duas features do Dionaea que não existem na captura real mostram o problema na prática.',
      usage:
        'Ajuda a justificar a rotulagem cega de amostras reais (data_pipeline/amostra_avaliacao.py, backend/rotulagem.py) e a ressalva sobre execução única dos modelos de sequência.',
    },
    en: {
      summary:
        'Lists ten recurring pitfalls in ML-for-security work, such as sampling bias, label inaccuracy, data snooping, lab-only evaluation and weak baselines, and shows how each inflates results.',
      relation:
        "Works as a checklist for BeeIA: the synthetic dataset is a case of sampling bias, and the two Dionaea features absent from real captures show the problem in practice.",
      usage:
        'Supports the blind labeling of real samples (data_pipeline/amostra_avaliacao.py, backend/rotulagem.py) and the single-run caveat for the sequence models.',
    },
  },
  {
    id: 'tobin',
    source: 'extra',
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
        'É a mesma ideia do coeficiente de ruído do gerador sintético do BeeIA e do problema que ele tenta atacar: o "gap simulação → realidade".',
      usage:
        'Parâmetro --noise em data_pipeline/build_dataset.py (noise ∈ [0,1]) e nos experimentos de ruído e generalização apresentados no banner.',
    },
    en: {
      summary:
        'From robotics: instead of making the simulation perfect, randomize as much of the simulated environment as possible so the real world looks like "just another variation" and the model generalizes.',
      relation:
        "The same idea behind BeeIA's synthetic generator noise coefficient and the problem it targets: the simulation-to-reality gap.",
      usage:
        '--noise parameter in data_pipeline/build_dataset.py (noise ∈ [0,1]) and the noise and generalization experiments shown on the banner.',
    },
  },
  {
    id: 'hochreiter',
    source: 'extra',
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
        'O TCC2 testou modelos de sequência sobre os eventos crus de cada sessão, sem features manuais. A LSTM superou o Random Forest por +0,0126 de F1, a um custo de 150 minutos de treino.',
      usage:
        'nn.LSTM em ml/sequence/train.py (dataset em ml/sequence/dataset.py); comparação na Seção 5.5 do artigo consolidado.',
    },
    en: {
      summary:
        'Introduces the LSTM, a recurrent network with memory cells and gates that control what to keep and what to forget, solving vanishing gradients on long sequences.',
      relation:
        'TCC2 tested sequence models on the raw events of each session, without hand-made features. The LSTM beat Random Forest by +0.0126 F1, at the cost of 150 minutes of training.',
      usage:
        'nn.LSTM in ml/sequence/train.py (dataset in ml/sequence/dataset.py); comparison in Section 5.5 of the consolidated paper.',
    },
  },
  {
    id: 'vaswani',
    source: 'extra',
    kind: 'conference',
    topics: ['deep'],
    year: 2017,
    authors: 'Ashish Vaswani et al.',
    title: 'Attention Is All You Need',
    venue: 'Advances in Neural Information Processing Systems (NeurIPS)',
    url: 'https://arxiv.org/abs/1706.03762',
    abnt:
      'VASWANI, Ashish et al. Attention is all you need. In: ADVANCES IN NEURAL INFORMATION PROCESSING SYSTEMS, 30., 2017. Proceedings [...]. 2017.',
    pt: {
      summary:
        'Apresenta o Transformer, arquitetura baseada só em atenção, sem recorrência. Base de praticamente todos os LLMs modernos.',
      relation:
        'Aparece duas vezes no BeeIA: como encoder de sequência comparado à LSTM (empataram, mas o Transformer levou 3,3× mais tempo) e como base do LLM que escreve os relatórios.',
      usage:
        'nn.TransformerEncoder em ml/sequence/train.py; e o módulo backend/llm.py, que usa um modelo Claude via API da Anthropic para gerar o relatório em linguagem natural.',
    },
    en: {
      summary:
        'Introduces the Transformer, an attention-only architecture with no recurrence. The basis of virtually every modern LLM.',
      relation:
        'Shows up twice in BeeIA: as the sequence encoder compared to the LSTM (they tied, but the Transformer took 3.3× longer) and as the basis of the LLM that writes the reports.',
      usage:
        'nn.TransformerEncoder in ml/sequence/train.py; and backend/llm.py, which calls a Claude model through the Anthropic API to write the natural-language report.',
    },
  },
  {
    id: 'alahmadi',
    source: 'extra',
    kind: 'conference',
    topics: ['eval'],
    year: 2022,
    authors: 'Bushra A. Alahmadi, Louise Axon, Ivan Martinovic',
    title: "99% False Positives: A Qualitative Study of SOC Analysts' Perspectives on Security Alarms",
    venue: '31st USENIX Security Symposium',
    url: 'https://www.usenix.org/conference/usenixsecurity22/presentation/alahmadi',
    abnt:
      "ALAHMADI, Bushra A.; AXON, Louise; MARTINOVIC, Ivan. 99% false positives: a qualitative study of SOC analysts' perspectives on security alarms. In: USENIX SECURITY SYMPOSIUM, 31., 2022, Boston. Proceedings [...]. USENIX Association, 2022.",
    pt: {
      summary:
        'Entrevistas com analistas de SOC mostram como o excesso de alertas falsos gera fadiga, desconfiança nas ferramentas e alertas ignorados, e o que os analistas esperam de uma boa ferramenta.',
      relation:
        'Dá evidência empírica ao problema que abre o TCC: a fadiga de alertas. É por isso que o BeeIA parte de honeypots (quase sem falso positivo) e entrega relatórios resumidos em vez de mais alertas.',
      usage:
        'Contextualiza a introdução do artigo e o desenho do dashboard (frontend/) e dos relatórios do LLM (backend/llm.py).',
    },
    en: {
      summary:
        'Interviews with SOC analysts show how a flood of false alarms causes fatigue, distrust in tools and ignored alerts, and what analysts expect from a good tool.',
      relation:
        'Gives empirical weight to the problem that opens the thesis: alert fatigue. That is why BeeIA starts from honeypots (almost no false positives) and delivers summarized reports instead of more alerts.',
      usage:
        'Frames the paper introduction and the design of the dashboard (frontend/) and the LLM reports (backend/llm.py).',
    },
  },
  {
    id: 'tavallaee',
    source: 'extra',
    kind: 'conference',
    topics: ['eval', 'data'],
    year: 2009,
    authors: 'Mahbod Tavallaee, Ebrahim Bagheri, Wei Lu, Ali A. Ghorbani',
    title: 'A Detailed Analysis of the KDD CUP 99 Data Set',
    venue: 'IEEE Symposium on Computational Intelligence for Security and Defense Applications (CISDA)',
    url: 'https://doi.org/10.1109/CISDA.2009.5356528',
    doi: '10.1109/CISDA.2009.5356528',
    abnt:
      'TAVALLAEE, Mahbod et al. A detailed analysis of the KDD CUP 99 data set. In: IEEE SYMPOSIUM ON COMPUTATIONAL INTELLIGENCE FOR SECURITY AND DEFENSE APPLICATIONS, 2009, Ottawa. Proceedings [...]. IEEE, 2009.',
    pt: {
      summary:
        'Mostra que o KDD Cup 99, base de detecção de intrusão mais usada na época, tinha registros duplicados e distribuição que inflava a acurácia. Propõe o NSL-KDD como versão corrigida.',
      relation:
        'O artigo do TCC cita o NSL-KDD como benchmark em que o XGBoost se destaca. Este trabalho mostra que o próprio dataset influencia o resultado, o mesmo alerta que os dados sintéticos do BeeIA deram.',
      usage:
        'Apoio para a Seção 2.2 (XGBoost e benchmarks) e para a discussão sobre a qualidade do dataset de treino.',
    },
    en: {
      summary:
        'Shows that KDD Cup 99, the most used intrusion detection dataset at the time, had duplicate records and a distribution that inflated accuracy. Proposes NSL-KDD as a corrected version.',
      relation:
        "The thesis cites NSL-KDD as a benchmark where XGBoost excels. This paper shows the dataset itself shapes the result, the same warning BeeIA's synthetic data gave.",
      usage:
        'Supports Section 2.2 (XGBoost and benchmarks) and the discussion on training data quality.',
    },
  },
  {
    id: 'provos',
    source: 'extra',
    kind: 'conference',
    topics: ['honeypots'],
    year: 2004,
    authors: 'Niels Provos',
    title: 'A Virtual Honeypot Framework',
    venue: '13th USENIX Security Symposium',
    url: 'https://www.usenix.org/conference/13th-usenix-security-symposium/virtual-honeypot-framework',
    abnt:
      'PROVOS, Niels. A virtual honeypot framework. In: USENIX SECURITY SYMPOSIUM, 13., 2004, San Diego. Proceedings [...]. USENIX Association, 2004.',
    pt: {
      summary:
        'Apresenta o Honeyd, que simula milhares de hosts virtuais com pilhas de rede e serviços diferentes numa única máquina. Popularizou honeypots de baixa interação em escala.',
      relation:
        'Precursor direto do Dionaea e do modelo T-Pot: emular serviços vulneráveis de forma barata e isolada para capturar tráfego automatizado.',
      usage:
        'Contexto histórico para a escolha de honeypots emulados em containers (docker-compose.yml) em vez de máquinas vulneráveis reais.',
    },
    en: {
      summary:
        'Introduces Honeyd, which simulates thousands of virtual hosts with different network stacks and services on a single machine. Made low-interaction honeypots practical at scale.',
      relation:
        'A direct ancestor of Dionaea and the T-Pot model: emulate vulnerable services cheaply and in isolation to capture automated traffic.',
      usage:
        'Historical context for choosing emulated honeypots in containers (docker-compose.yml) over real vulnerable machines.',
    },
  },
  {
    id: 'mitre',
    source: 'extra',
    kind: 'framework',
    topics: ['eval', 'honeypots'],
    year: null,
    authors: 'The MITRE Corporation',
    title: 'MITRE ATT&CK®',
    venue: 'attack.mitre.org',
    url: 'https://attack.mitre.org/',
    abnt: 'MITRE CORPORATION. MITRE ATT&CK. Disponível em: https://attack.mitre.org/. Acesso em: 4 nov. 2026.',
    pt: {
      summary:
        'Catálogo aberto de táticas (o objetivo do atacante) e técnicas (como ele chega lá), construído a partir de ataques reais. Linguagem comum entre SOCs, fornecedores e pesquisadores.',
      relation:
        'As classes do BeeIA mapeiam bem em técnicas ATT&CK: brute_force em Brute Force (T1110), recon em Discovery, malware_download em Ingress Tool Transfer (T1105) e reverse shell em Command and Scripting Interpreter (T1059).',
      usage:
        'Sugestão de trabalho futuro: rotular cada sessão também com o ID ATT&CK, para os relatórios do LLM falarem a língua dos analistas.',
    },
    en: {
      summary:
        'An open catalog of tactics (the attacker goal) and techniques (how they get there), built from real attacks. The common language between SOCs, vendors and researchers.',
      relation:
        'BeeIA classes map neatly onto ATT&CK techniques: brute_force to Brute Force (T1110), recon to Discovery, malware_download to Ingress Tool Transfer (T1105) and reverse shell to Command and Scripting Interpreter (T1059).',
      usage:
        'Suggested future work: also tag each session with its ATT&CK ID so the LLM reports speak the analysts’ language.',
    },
  },

  // ─── Ferramentas ──────────────────────────────────────────
  {
    id: 'cowrie',
    source: 'tool',
    kind: 'software',
    topics: ['tools', 'honeypots'],
    year: null,
    authors: 'Michel Oosterhof e contribuidores',
    title: 'Cowrie — SSH/Telnet Honeypot',
    venue: 'Software livre (BSD)',
    url: 'https://github.com/cowrie/cowrie',
    abnt: 'COWRIE. Cowrie SSH/Telnet honeypot. Disponível em: https://github.com/cowrie/cowrie. Acesso em: 4 nov. 2026.',
    pt: {
      summary:
        'Honeypot de média/alta interação que emula um shell Linux nos protocolos SSH e Telnet, registrando logins, comandos, downloads e sessões inteiras em JSON.',
      relation:
        'Fonte dos dados do primeiro classificador do BeeIA (4 classes: brute_force, recon, malware_download, command_injection).',
      usage:
        'Container no docker-compose.yml; o backend/log_watcher.py acompanha o log JSONL e extrai as 13 features em tempo real.',
    },
    en: {
      summary:
        'A medium/high-interaction honeypot that emulates a Linux shell over SSH and Telnet, logging logins, commands, downloads and full sessions as JSON.',
      relation:
        "Data source for BeeIA's first classifier (4 classes: brute_force, recon, malware_download, command_injection).",
      usage:
        'Container in docker-compose.yml; backend/log_watcher.py tails the JSONL log and extracts the 13 features in real time.',
    },
  },
  {
    id: 'dionaea',
    source: 'tool',
    kind: 'software',
    topics: ['tools', 'honeypots'],
    year: null,
    authors: 'DinoTools e contribuidores',
    title: 'Dionaea — Malware Capture Honeypot',
    venue: 'Software livre (GPL)',
    url: 'https://github.com/DinoTools/dionaea',
    abnt: 'DINOTOOLS. Dionaea. Disponível em: https://github.com/DinoTools/dionaea. Acesso em: 4 nov. 2026.',
    pt: {
      summary:
        'Honeypot de baixa/média interação que emula SMB, FTP, MSSQL, MQTT, HTTP e outros serviços explorados por worms e botnets, com emulação de shellcode para capturar binários.',
      relation:
        'Gerou o principal resultado do TCC2: 112.364 eventos de 1.576 IPs em 14 dias, usados para testar o modelo treinado em dados sintéticos.',
      usage:
        'backend/dionaea_classifier.py e ml/dionaea/ (10 features, 4 classes sintéticas como port_scan e exploit_attempt); análise real em data_pipeline/extract_dionaea_real.py.',
    },
    en: {
      summary:
        'A low/medium-interaction honeypot that emulates SMB, FTP, MSSQL, MQTT, HTTP and other services abused by worms and botnets, with shellcode emulation to capture binaries.',
      relation:
        'Produced the main TCC2 result: 112,364 events from 1,576 IPs over 14 days, used to test the model trained on synthetic data.',
      usage:
        'backend/dionaea_classifier.py and ml/dionaea/ (10 features, 4 synthetic classes such as port_scan and exploit_attempt); real-data analysis in data_pipeline/extract_dionaea_real.py.',
    },
  },
  {
    id: 'tpot',
    source: 'tool',
    kind: 'software',
    topics: ['tools', 'honeypots'],
    year: null,
    authors: 'Telekom Security',
    title: 'T-Pot CE — The All In One Honeypot Platform',
    venue: 'Software livre (GPL-3.0)',
    url: 'https://github.com/telekom-security/tpotce',
    abnt: 'TELEKOM SECURITY. T-Pot: the all in one multi honeypot platform. Disponível em: https://github.com/telekom-security/tpotce. Acesso em: 4 nov. 2026.',
    pt: {
      summary:
        'Distribuição que reúne dezenas de honeypots em containers Docker, com volumes compartilhados, Nginx e painel centralizado.',
      relation:
        'O repositório do BeeIA é um derivado limpo do T-Pot CE: herda a estrutura de containers e permite plugar outros honeypots seguindo o padrão usado no Dionaea.',
      usage:
        'docker-compose.yml no formato T-Pot, tpotinit, Nginx e variáveis TPOT_* do .env.',
    },
    en: {
      summary:
        'A distribution bundling dozens of honeypots in Docker containers, with shared volumes, Nginx and a central dashboard.',
      relation:
        "BeeIA's repository is a clean derivative of T-Pot CE: it inherits the container layout and lets other honeypots plug in following the Dionaea pattern.",
      usage:
        'T-Pot style docker-compose.yml, tpotinit, Nginx and the TPOT_* variables in .env.',
    },
  },
];

export const refsUi = {
  pt: {
    pageTitle: 'Referências',
    tag: 'TCC · BeeIA · IESB 2026',
    title: 'Referências do BeeIA',
    lead:
      'Tudo que embasou o trabalho, com o que cada obra diz, por que ela importa para o projeto e onde ela aparece no código. Inclui as referências do artigo e do banner, mais leituras complementares que dialogam com os resultados.',
    qr: 'Chegou pelo QR code do banner? Esta é a lista completa.',
    advisor: 'Orientação',
    pdf: 'Baixar caderno (PDF)',
    repo: 'Repositório',
    project: 'Ver projeto',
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
      eval: 'Avaliação & SOC',
      networks: 'Redes',
      data: 'Dados',
      tools: 'Ferramentas',
    },
    sources: {
      all: 'Todas',
      article: 'Citadas no artigo',
      banner: 'Citadas no banner',
      extra: 'Complementares',
      tool: 'Ferramentas',
    },
    sections: {
      article: {
        title: 'Citadas no artigo',
        sub: 'Referências do artigo do TCC e do caderno técnico que acompanha a banca.',
      },
      banner: {
        title: 'Citadas no banner',
        sub: 'Os artigos originais dos algoritmos e da biblioteca usados no experimento.',
      },
      extra: {
        title: 'Leituras complementares',
        sub: 'Não estão no artigo, mas explicam ou aprofundam o que o BeeIA encontrou. Boas para a defesa.',
      },
      tool: {
        title: 'Ferramentas',
        sub: 'Os softwares livres sobre os quais o sistema foi construído.',
      },
    },
    kinds: { book: 'Livro', article: 'Artigo', conference: 'Conferência', software: 'Software', framework: 'Framework' },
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
    note: 'Os links levam à página da obra (DOI, editora ou arXiv). Livros sem página aberta apontam para uma busca no Google Livros.',
  },
  en: {
    pageTitle: 'References',
    tag: 'Capstone · BeeIA · IESB 2026',
    title: 'BeeIA references',
    lead:
      'Everything behind the thesis: what each work says, why it matters to the project and where it shows up in the code. Includes the paper and banner references, plus further reading that speaks to the results.',
    qr: 'Came from the banner QR code? This is the full list.',
    advisor: 'Advisor',
    pdf: 'Download booklet (PDF)',
    repo: 'Repository',
    project: 'See project',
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
      eval: 'Evaluation & SOC',
      networks: 'Networking',
      data: 'Data',
      tools: 'Tools',
    },
    sources: {
      all: 'All',
      article: 'Cited in the paper',
      banner: 'Cited on the banner',
      extra: 'Further reading',
      tool: 'Tools',
    },
    sections: {
      article: {
        title: 'Cited in the paper',
        sub: 'References from the thesis paper and the technical booklet handed to the committee.',
      },
      banner: {
        title: 'Cited on the banner',
        sub: 'The original papers of the algorithms and library used in the experiment.',
      },
      extra: {
        title: 'Further reading',
        sub: 'Not in the paper, but they explain or deepen what BeeIA found. Handy for the defense.',
      },
      tool: {
        title: 'Tools',
        sub: 'The open-source software the system was built on.',
      },
    },
    kinds: { book: 'Book', article: 'Journal', conference: 'Conference', software: 'Software', framework: 'Framework' },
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
    note: 'Links go to the work page (DOI, publisher or arXiv). Books without an open page point to a Google Books search.',
  },
};
