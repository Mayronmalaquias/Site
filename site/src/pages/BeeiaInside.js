// BeeIA por dentro (/beeia): como cada número do sistema é calculado.
// Escrita para a banca do TCC (inclui um professor de Cálculo 2), por isso cada
// passo traz a fórmula, um exemplo numérico e o valor medido no BeeIA.
// Fontes (repo tpotce-TCC): artigo v9, Docs/Process/05, 09 e 12,
// Docs/artigo-tcc2-consolidado.md, ml/experiments/results/report.md e
// ml/sequence/resultados/comparacao.json. Os valores marcados como "cálculo
// nosso" são derivados aqui a partir desses números, não constam no artigo.
import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowLeft, FiBookOpen, FiGithub } from 'react-icons/fi';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import Layout from '../components/Layout';
import { usePrefs } from '../context/Preferences';
import '../assets/css/beeia.css';

const T = String.raw;

function M({ t }) {
  const html = useMemo(() => katex.renderToString(t, { throwOnError: false }), [t]);
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

// Fórmula em destaque. `w` é a legenda "onde": lista de [símbolo em TeX, significado],
// para cada variável ser explicada logo abaixo da fórmula.
function Eq({ t, w }) {
  const html = useMemo(() => katex.renderToString(t, { throwOnError: false, displayMode: true }), [t]);
  if (!w) return <div className="pf-bx-eq" dangerouslySetInnerHTML={{ __html: html }} />;
  return (
    <div className="pf-bx-eqwrap">
      <div className="pf-bx-eq" dangerouslySetInnerHTML={{ __html: html }} />
      <dl className="pf-bx-vars">
        <span>onde</span>
        {w.map(([sym, desc]) => (
          <div key={sym}>
            <dt>
              <M t={sym} />
            </dt>
            <dd>{desc}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Note({ kind = 'example', label, children }) {
  const labels = { example: 'Exemplo numérico', beeia: 'No BeeIA', warn: 'Cuidado na leitura', calc: 'Ligação com o Cálculo' };
  return (
    <div className={`pf-bx-note is-${kind === 'calc' ? 'example' : kind}`}>
      <span>{label || labels[kind]}</span>
      {children}
    </div>
  );
}

function Section({ id, n, title, intro, children }) {
  return (
    <section className="pf-bx-sec" id={id}>
      <header>
        <span className="pf-bx-num">{n}</span>
        <h2>{title}</h2>
        {intro && <p>{intro}</p>}
      </header>
      {children}
    </section>
  );
}

function Block({ title, children }) {
  return (
    <div className="pf-bx-block">
      {title && <h3>{title}</h3>}
      {children}
    </div>
  );
}

function Table({ head, rows, caption, numCols = [] }) {
  return (
    <div className="pf-bx-table">
      <table>
        {caption && <caption>{caption}</caption>}
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={h} className={numCols.includes(i) ? 'num' : undefined}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => {
            if (r.group) {
              return (
                <tr key={ri} className="is-group">
                  <td colSpan={head.length}>{r.group}</td>
                </tr>
              );
            }
            const cells = r.cells || r;
            return (
              <tr key={ri} className={r.total ? 'is-total' : undefined}>
                {cells.map((c, ci) => (
                  <td key={ci} className={numCols.includes(ci) ? 'num' : r.wrap === ci ? 'wrap' : undefined}>
                    {c}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

// ─── Gráfico: F1-macro × ambiguidade (report.md, 7 execuções por ponto) ─────
const NOISE = [0, 0.2, 0.4, 0.6, 0.8, 1.0];
const SERIES = [
  { key: 'rf', name: 'Random Forest', cls: 's1', marker: 'circle', v: [1.0, 0.9748, 0.9473, 0.9231, 0.9052, 0.8874] },
  { key: 'svm', name: 'SVM (normalizada)', cls: 's2', marker: 'square', v: [1.0, 0.9745, 0.95, 0.9241, 0.9047, 0.8931] },
  { key: 'xgb', name: 'XGBoost', cls: 's3', marker: 'triangle', v: [1.0, 0.9756, 0.9488, 0.9222, 0.9041, 0.8897] },
];
const fmt = (x, d = 4) => x.toFixed(d).replace('.', ',');

function Marker({ shape, x, y, cls, r = 4.5 }) {
  if (shape === 'square') return <rect className={`marker ${cls}`} x={x - r} y={y - r} width={r * 2} height={r * 2} rx="1" />;
  if (shape === 'triangle')
    return <path className={`marker ${cls}`} d={`M${x},${y - r - 1} L${x + r + 1},${y + r} L${x - r - 1},${y + r} Z`} />;
  return <circle className={`marker ${cls}`} cx={x} cy={y} r={r} />;
}

function NoiseChart() {
  const [hover, setHover] = useState(null);
  const W = 640;
  const H = 300;
  const pad = { l: 52, r: 16, t: 14, b: 44 };
  const yMin = 0.88;
  const yMax = 1.0;
  const sx = (v) => pad.l + (v / 1) * (W - pad.l - pad.r);
  const sy = (v) => pad.t + ((yMax - v) / (yMax - yMin)) * (H - pad.t - pad.b);
  const yTicks = [0.88, 0.91, 0.94, 0.97, 1.0];
  const colW = (W - pad.l - pad.r) / (NOISE.length - 1);

  return (
    <figure className="pf-bx-chart">
      <div className="pf-bx-legend" aria-hidden="true">
        {SERIES.map((s) => (
          <span key={s.key}>
            <svg viewBox="0 0 22 12">
              <line className={s.cls} x1="0" y1="6" x2="22" y2="6" strokeWidth="2" />
              <Marker shape={s.marker} x={11} y={6} cls={s.cls} r={3.5} />
            </svg>
            {s.name}
          </span>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="F1-macro de Random Forest, SVM e XGBoost caindo de 1,00 para cerca de 0,89 conforme a ambiguidade vai de 0 a 1. As três curvas praticamente se sobrepõem."
        onMouseLeave={() => setHover(null)}
      >
        <g className="grid">
          {yTicks.map((t) => (
            <line key={t} x1={pad.l} x2={W - pad.r} y1={sy(t)} y2={sy(t)} />
          ))}
        </g>
        <g className="axis">
          {yTicks.map((t) => (
            <text key={t} x={pad.l - 8} y={sy(t) + 4} textAnchor="end">
              {fmt(t, 2)}
            </text>
          ))}
          {NOISE.map((n) => (
            <text key={n} x={sx(n)} y={H - pad.b + 18} textAnchor="middle">
              {fmt(n, 1)}
            </text>
          ))}
          <text x={(pad.l + W - pad.r) / 2} y={H - 6} textAnchor="middle">
            nível de ambiguidade injetada
          </text>
        </g>
        {hover !== null && <line className="cross" x1={sx(NOISE[hover])} x2={sx(NOISE[hover])} y1={pad.t} y2={H - pad.b} />}
        {SERIES.map((s) => (
          <g key={s.key}>
            <path className={`line ${s.cls}`} d={s.v.map((v, i) => `${i ? 'L' : 'M'}${sx(NOISE[i])},${sy(v)}`).join(' ')} />
            {s.v.map((v, i) => (
              <Marker key={i} shape={s.marker} x={sx(NOISE[i])} y={sy(v)} cls={s.cls} />
            ))}
          </g>
        ))}
        {NOISE.map((n, i) => (
          <rect
            key={n}
            x={sx(n) - colW / 2}
            y={pad.t}
            width={colW}
            height={H - pad.t - pad.b}
            fill="transparent"
            onMouseEnter={() => setHover(i)}
            onFocus={() => setHover(i)}
            onBlur={() => setHover(null)}
            tabIndex={0}
            aria-label={`Ambiguidade ${fmt(n, 1)}: ${SERIES.map((s) => `${s.name} ${fmt(s.v[i])}`).join(', ')}`}
          />
        ))}
      </svg>
      {hover !== null && (
        <div className="pf-bx-tip" style={{ left: `clamp(0px, calc(${(sx(NOISE[hover]) / W) * 100}% + 12px), calc(100% - 180px))` }}>
          <b>Ambiguidade {fmt(NOISE[hover], 1)}</b>
          {SERIES.map((s) => (
            <div key={s.key}>
              <span>{s.name}</span>
              <strong>{fmt(s.v[hover])}</strong>
            </div>
          ))}
        </div>
      )}
    </figure>
  );
}

const TOC = [
  ['pipeline', 'Do ataque à classe'],
  ['features', 'Do log ao vetor'],
  ['escala', 'Normalização'],
  ['arvores', 'Árvores e Random Forest'],
  ['svm', 'SVM'],
  ['xgboost', 'XGBoost'],
  ['sequencia', 'LSTM e Transformer'],
  ['metricas', 'Como medimos'],
  ['laboratorio', 'Resultados no laboratório'],
  ['real', 'No tráfego real'],
  ['revisao', 'Revisão humana cega'],
  ['limites', 'Limitações'],
];

function BeeiaInside() {
  const { lang } = usePrefs();

  return (
    <Layout title="BeeIA por dentro">
      <section className="pf-page-hero pf-bx-hero">
        <div className="pf-container">
          <span className="pf-tag">TCC · BeeIA · IESB 2026</span>
          <h1>BeeIA por dentro: cálculos, métricas e resultados</h1>
          <p className="pf-lead">
            Como uma conexão de um atacante vira um vetor de números, como cada algoritmo decide a classe do ataque, com
            que fórmula medimos o acerto e o que os números mostraram no laboratório e na internet de verdade.
          </p>
          <div className="pf-bx-meta">
            <span>Tráfego real: 06/09 a 12/11/2026</span>
            <span>Revisão cega apurada em 01/12/2026</span>
            <span>Notação: vírgula decimal</span>
          </div>
          {lang === 'en' && (
            <p className="pf-bx-lang">
              This page is written in Portuguese for the thesis committee. Formulas and tables are language-independent.
            </p>
          )}
          <div className="pf-actions">
            <Link to="/referencias" className="pf-btn pf-btn-ghost">
              <FiBookOpen /> Referências
            </Link>
            <a href="https://github.com/Mayronmalaquias/tpotce-TCC" className="pf-btn pf-btn-ghost" target="_blank" rel="noreferrer">
              <FiGithub /> Código-fonte
            </a>
          </div>
        </div>
      </section>

      <section className="pf-section pf-section-tight">
        <div className="pf-container pf-bx-layout">
          <nav className="pf-bx-toc" aria-label="Sumário">
            <p>Sumário</p>
            {TOC.map(([id, label], i) => (
              <a key={id} href={`#${id}`}>
                {String(i + 1).padStart(2, '0')} · {label}
              </a>
            ))}
          </nav>

          <div className="pf-bx-content">
            {/* ─── 1. PIPELINE ─────────────────────────────────── */}
            <Section
              id="pipeline"
              n="01"
              title="Do ataque à classe"
              intro="O BeeIA é, matematicamente, uma composição de funções: os eventos brutos de uma sessão viram um vetor de números, e um modelo leva esse vetor a uma distribuição de probabilidade sobre as classes de ataque."
            >
              <Block>
                <ol className="pf-bx-flow">
                  <li>
                    <em>captura</em>
                    <strong>Honeypots</strong>Cowrie (SSH/Telnet) e Dionaea (SMB, MySQL, MSSQL, FTP…) registram cada evento em JSON.
                  </li>
                  <li>
                    <em>agrupamento</em>
                    <strong>Sessão</strong>O <code>log_watcher</code> junta os eventos de uma mesma conexão (Cowrie) ou de um mesmo IP numa janela (Dionaea).
                  </li>
                  <li>
                    <em>φ : eventos → ℝⁿ</em>
                    <strong>Features</strong>13 números por sessão no Cowrie, 7 no Dionaea.
                  </li>
                  <li>
                    <em>f : ℝⁿ → Δᴷ</em>
                    <strong>Modelo</strong>Random Forest devolve uma probabilidade por classe.
                  </li>
                  <li>
                    <em>argmax</em>
                    <strong>Painel</strong>Classe, confiança, mapa e relatório do LLM em menos de 2 s.
                  </li>
                </ol>
                <Eq t={T`\begin{gathered} \mathbf{x} = \varphi(\text{sessão}) \\ \hat{y} \;=\; \arg\max_{k \in \{1,\dots,K\}} \; p_k(\mathbf{x}) \\ \text{confiança} \;=\; \max_k \, p_k(\mathbf{x}) \end{gathered}`}
                  w={[
                    [T`\mathbf{x}`, 'vetor de features da sessão: a lista de números que descreve o comportamento do atacante (13 números no Cowrie, 7 no Dionaea)'],
                    [T`\varphi`, 'função de extração: lê os eventos brutos da sessão e devolve o vetor x (seção 2)'],
                    [T`K`, 'número de classes de ataque possíveis (4 no Cowrie, 6 no Dionaea)'],
                    [T`k`, 'índice de uma classe, de 1 a K (por exemplo, k = 1 pode ser força bruta)'],
                    [T`p_k(\mathbf{x})`, 'probabilidade, dada pelo modelo, de a sessão x ser da classe k; as K probabilidades somam 1'],
                    [T`\arg\max_k`, 'o valor de k que torna p_k o maior possível, ou seja, a classe mais provável'],
                    [T`\hat{y}`, 'classe prevista pelo modelo (o “chapéu” indica que é uma estimativa, não o rótulo verdadeiro)'],
                  ]}
                />
                <p>
                  Aqui <M t={T`\Delta^K = \{\mathbf{p} \in \mathbb{R}^K : p_k \ge 0,\ \sum_k p_k = 1\}`} /> é o simplex das
                  distribuições de probabilidade sobre <M t="K" /> classes (<M t="K=4" /> no Cowrie, <M t="K=6" /> no Dionaea).
                </p>
                <Note kind="beeia">
                  <p>
                    O sistema previa bloquear o IP no firewall quando <M t={T`\max_k p_k \ge 0{,}95`} />. Na coleta, esse
                    bloqueio ficou desligado de propósito (bloquear o atacante interromperia a captura). Só 25 sessões do Cowrie
                    atingiram esse limiar: a confiança média do modelo sintético no tráfego real foi 0,64.
                  </p>
                </Note>
              </Block>
            </Section>

            {/* ─── 2. FEATURES ─────────────────────────────────── */}
            <Section
              id="features"
              n="02"
              title="Do log ao vetor: como cada feature é calculada"
              intro="O modelo nunca vê o IP nem o texto bruto. Ele vê só números que descrevem o comportamento. Cada um é uma função simples dos eventos da sessão."
            >
              <Block title="Notação">
                <p>
                  Numa sessão do Cowrie, sejam <M t={T`t_{\text{con}}`} /> e <M t={T`t_{\text{fim}}`} /> os instantes de conexão e
                  encerramento, <M t={T`t_1 < t_2 < \dots < t_n`} /> os instantes das tentativas de login que falharam (em ms),{' '}
                  <M t="c" /> o número de comandos digitados e <M t={T`\mathbf{1}[\cdot]`} /> a função indicadora (vale 1 se a
                  condição é verdadeira, 0 se não).
                </p>
                <Eq
                  t={T`\begin{aligned}
D &= t_{\text{fim}} - t_{\text{con}} \quad \text{(duração, em s)} \\
\Delta_i &= t_{i+1} - t_i, \quad i = 1,\dots,n-1 \\
\bar{\Delta} &= \frac{1}{n-1}\sum_{i=1}^{n-1} \Delta_i \quad (0 \text{ se } n < 2) \\
\Delta_{\min} &= \min_i \Delta_i \quad (0 \text{ se } n < 2) \\
\text{taxa} &= \frac{60\,c}{D} \quad (0 \text{ se } D = 0)
\end{aligned}`}
                  w={[
                    [T`t_{\text{con}},\ t_{\text{fim}}`, 'instantes em que a conexão abriu e fechou (registrados pelo Cowrie)'],
                    [T`D`, 'duração da sessão, em segundos'],
                    [T`n`, 'número de tentativas de login que falharam'],
                    [T`t_i`, 'instante da i-ésima tentativa de login, em milissegundos, em ordem crescente'],
                    [T`\Delta_i`, 'tempo entre a tentativa i e a seguinte (há n − 1 intervalos para n tentativas)'],
                    [T`\bar{\Delta}`, 'média dos intervalos (a barra indica média)'],
                    [T`\Delta_{\min}`, 'menor intervalo entre duas tentativas seguidas'],
                    [T`c`, 'número de comandos digitados no shell falso'],
                    [T`\text{taxa}`, 'comandos por minuto: c comandos em D segundos, multiplicado por 60'],
                  ]}
                />
              </Block>

              <Block title="As 13 features do Cowrie (SSH/Telnet)">
                <Table
                  head={['Feature', 'Cálculo', 'O que revela']}
                  rows={[
                    { cells: ['login_attempt_count', <M t="n" />, 'Volume de tentativas (força bruta)'], wrap: 2 },
                    { cells: ['login_success', <M t={T`\mathbf{1}[\text{houve login aceito}]`} />, 'Se o atacante entrou no shell'], wrap: 2 },
                    { cells: ['unique_usernames', <M t={T`|\{u_1,\dots,u_n\}|`} />, 'Variedade de usuários (dicionário)'], wrap: 2 },
                    { cells: ['unique_passwords', <M t={T`|\{s_1,\dots,s_n\}|`} />, 'Variedade de senhas'], wrap: 2 },
                    { cells: ['session_duration_s', <M t="D" />, 'Bots rápidos × operador humano'], wrap: 2 },
                    { cells: ['command_count', <M t="c" />, 'Atividade dentro do shell'], wrap: 2 },
                    { cells: ['avg_login_interval_ms', <M t={T`\bar{\Delta}`} />, 'Ritmo médio das tentativas'], wrap: 2 },
                    { cells: ['min_login_interval_ms', <M t={T`\Delta_{\min}`} />, 'Abaixo de ~100 ms, só automação'], wrap: 2 },
                    { cells: ['has_wget_curl', <M t={T`\mathbf{1}[\texttt{wget}\lor\texttt{curl}]`} />, 'Tentativa de baixar algo'], wrap: 2 },
                    { cells: ['has_reverse_shell', <M t={T`\mathbf{1}[\texttt{/dev/tcp}, \texttt{nc -e}, \dots]`} />, 'Canal de controle remoto'], wrap: 2 },
                    { cells: ['has_recon_commands', <M t={T`\mathbf{1}[\texttt{uname}, \texttt{whoami}, \dots]`} />, 'Reconhecimento do sistema'], wrap: 2 },
                    { cells: ['has_file_download', <M t={T`\mathbf{1}[\text{download concluído}]`} />, 'Arquivo efetivamente baixado'], wrap: 2 },
                    { cells: ['command_rate_per_min', <M t={T`60c/D`} />, 'Velocidade de digitação/script'], wrap: 2 },
                  ]}
                  caption="Implementação: data_pipeline/extract_features.py (treino) e backend/classifier.py (tempo real)."
                />
                <Note>
                  <p>
                    Um bot faz 4 tentativas de login, aos 0, 250, 400 e 1.000 ms. Então <M t="n=4" />, os intervalos são{' '}
                    <M t={T`\Delta = (250,\ 150,\ 600)`} /> e
                  </p>
                  <Eq t={T`\bar{\Delta} = \frac{250+150+600}{3} \approx 333{,}3\ \text{ms}, \qquad \Delta_{\min} = 150\ \text{ms}.`} />
                  <p>Sem comandos, <M t="c=0" /> e a taxa é 0. O vetor final tem 13 coordenadas, a maioria zero, o que é típico do tráfego real.</p>
                </Note>
              </Block>

              <Block title="As 7 features do Dionaea (modelo treinado com tráfego real)">
                <p>
                  O Dionaea não tem o conceito de sessão: cada conexão TCP é isolada. O BeeIA agrupa as conexões de um mesmo IP numa
                  janela de atividade, encerrada por inatividade. Sejam <M t="m" /> o número de conexões do IP na janela e{' '}
                  <M t={T`\tau_1 < \dots < \tau_m`} /> os instantes de cada conexão (<M t={T`\tau`} /> é a letra grega “tau”, usada
                  aqui só para não confundir com os <M t="t_i" /> do Cowrie):
                </p>
                <Table
                  head={['Feature', 'Cálculo']}
                  rows={[
                    ['connection_count', <M t="m" />],
                    ['unique_ports', <M t={T`|\{\text{porta de destino}\}|`} />],
                    ['unique_protocols', <M t={T`|\{\text{smbd}, \text{mysqld}, \dots\}|`} />],
                    ['session_duration_s', <M t={T`\tau_m - \tau_1`} />],
                    ['avg_connection_interval_ms', <M t={T`\frac{1}{m-1}\sum (\tau_{i+1}-\tau_i)`} />],
                    ['min_connection_interval_ms', <M t={T`\min_i (\tau_{i+1}-\tau_i)`} />],
                    ['login_attempt_count', <M t={T`\textstyle\sum \text{credenciais enviadas}`} />],
                  ]}
                  caption="Implementação: backend/dionaea_classifier.py. O modelo sintético tinha 10 features; três não existem no log real (ver seção 10)."
                />
              </Block>
            </Section>

            {/* ─── 3. NORMALIZAÇÃO ─────────────────────────────── */}
            <Section
              id="escala"
              n="03"
              title="Normalização: por que a SVM parecia pior"
              intro="As features vivem em escalas muito diferentes: flags valem 0 ou 1, e a contagem de logins chega a 299 no dado sintético. Isso importa para qualquer modelo que mede distância."
            >
              <Block>
                <Eq t={T`\begin{gathered} z_j = \frac{x_j - \mu_j}{\sigma_j} \\[4pt] \mu_j = \frac{1}{N}\sum_{i=1}^N x_{ij}, \qquad \sigma_j = \sqrt{\frac{1}{N}\sum_{i=1}^N (x_{ij}-\mu_j)^2} \end{gathered}`}
                  w={[
                    [T`N`, 'número de sessões no conjunto de treino'],
                    [T`i`, 'índice da sessão (linha da tabela), de 1 a N'],
                    [T`j`, 'índice da feature (coluna da tabela), de 1 a 13 no Cowrie'],
                    [T`x_{ij}`, 'valor da feature j na sessão i, na escala original (ex.: 120 tentativas de login)'],
                    [T`\mu_j`, 'média da feature j no treino'],
                    [T`\sigma_j`, 'desvio padrão da feature j no treino: o quanto os valores se afastam da média, em média'],
                    [T`z_j`, 'valor normalizado: quantos desvios padrão a sessão está acima (z > 0) ou abaixo (z < 0) da média'],
                  ]}
                />
                <p>
                  Depois disso, toda feature tem média 0 e desvio 1 no treino (o <code>StandardScaler</code> do scikit-learn). Média e
                  desvio são calculados só no conjunto de treino e reaplicados no teste.
                </p>
                <Note>
                  <p>
                    Duas sessões diferem em <code>login_attempt_count</code> (120 contra 60) e em <code>has_reverse_shell</code> (1
                    contra 0). Sem normalizar, a distância euclidiana ao quadrado é
                  </p>
                  <Eq
                    t={T`\|\mathbf{x}-\mathbf{x}'\|^2 = \sum_{j=1}^{13}(x_j - x'_j)^2 = 60^2 + 1^2 = 3601,`}
                    w={[
                      [T`\mathbf{x},\ \mathbf{x}'`, 'as duas sessões comparadas'],
                      [T`\|\mathbf{x}-\mathbf{x}'\|`, 'distância euclidiana entre elas (o Pitágoras em 13 dimensões); só as duas features que diferem contribuem'],
                    ]}
                  />
                  <p>
                    e o reverse shell, que é o sinal mais grave, responde por <M t={T`1/3601 \approx 0{,}03\%`} /> da distância.
                    Exemplo ilustrativo.
                  </p>
                </Note>
                <Note kind="beeia">
                  <p>
                    No TCC1, a SVM ficou com F1-macro 0,85 e a diferença foi atribuída ao algoritmo. A medição do TCC2 mostrou que
                    a causa era a escala: no mesmo dataset e semente, a SVM foi de <strong>0,7798</strong> para{' '}
                    <strong>0,9240</strong> só com a normalização, e o treino caiu de 4,2 s para 1,8 s.
                  </p>
                </Note>
              </Block>
            </Section>

            {/* ─── 4. ÁRVORES ──────────────────────────────────── */}
            <Section
              id="arvores"
              n="04"
              title="Árvore de decisão e Random Forest (modelo em produção)"
              intro="Uma árvore faz perguntas do tipo “x_j ≤ s?” e, em cada folha, devolve a proporção de cada classe. O Random Forest é a média de 300 árvores diferentes."
            >
              <Block title="A árvore é uma função constante por partes">
                <Eq
                  t={T`T(\mathbf{x}) \;=\; \sum_{m=1}^{M} \mathbf{c}_m \,\mathbf{1}[\mathbf{x} \in R_m]`}
                  w={[
                    [T`T(\mathbf{x})`, 'resposta da árvore para a sessão x: um vetor com uma probabilidade por classe'],
                    [T`M`, 'número de folhas da árvore (as “caixas” finais)'],
                    [T`R_m`, 'região do espaço correspondente à folha m, definida pela sequência de perguntas “x_j ≤ s?” até ela'],
                    [T`\mathbf{1}[\mathbf{x} \in R_m]`, 'indicadora: vale 1 se a sessão cai na folha m e 0 nas outras; por isso só um termo da soma sobrevive'],
                    [T`\mathbf{c}_m`, 'proporção de cada classe entre as sessões de treino que caíram na folha m'],
                  ]}
                />
                <p>
                  As regiões <M t="R_m" /> são caixas retangulares do <M t={T`\mathbb{R}^{13}`} /> (cortes paralelos aos eixos) e{' '}
                  <M t={T`\mathbf{c}_m \in \Delta^K`} /> é a proporção de cada classe entre as sessões de treino que caíram ali.
                  Consequência importante: fora do intervalo visto no treino, a função é constante. Uma árvore que nunca viu mais
                  de 9 conexões responde para 11.004 conexões exatamente o que responde para 10 (seção 10).
                </p>
              </Block>

              <Block title="Como a árvore escolhe o corte: impureza de Gini">
                <Eq
                  t={T`G(S) = 1 - \sum_{k=1}^{K} p_k^2, \qquad p_k = \frac{|\{i \in S : y_i = k\}|}{|S|}`}
                  w={[
                    [T`S`, 'conjunto de sessões de treino que chegaram a um nó da árvore'],
                    [T`|S|`, 'quantidade de sessões em S (as barras verticais indicam “tamanho do conjunto”)'],
                    [T`y_i`, 'rótulo verdadeiro da sessão i'],
                    [T`p_k`, 'fração das sessões do nó que são da classe k'],
                    [T`G(S)`, 'impureza de Gini do nó: 0 se todas as sessões são da mesma classe, maior quanto mais misturado'],
                  ]}
                />
                <p>
                  <M t="G" /> é a probabilidade de errar ao sortear um rótulo segundo as proporções do nó: vale 0 num nó puro e{' '}
                  <M t={T`1 - 1/K`} /> com classes equilibradas. Para cada feature <M t="j" /> e limiar <M t="s" />, o nó{' '}
                  <M t="S" /> se divide em <M t={T`S_E = \{x_j \le s\}`} /> e <M t={T`S_D = \{x_j > s\}`} />, e a árvore escolhe o
                  par que maximiza o ganho:
                </p>
                <Eq
                  t={T`\Delta G(j,s) = G(S) - \frac{|S_E|}{|S|}\,G(S_E) - \frac{|S_D|}{|S|}\,G(S_D)`}
                  w={[
                    [T`j`, 'feature usada na pergunta (ex.: login_success)'],
                    [T`s`, 'limiar da pergunta (ex.: 0,5); a árvore testa todos os limiares possíveis'],
                    [T`S_E,\ S_D`, 'sessões que vão para a esquerda (x_j ≤ s) e para a direita (x_j > s)'],
                    [T`|S_E|/|S|`, 'peso de cada filho: a fração das sessões que foi para ele'],
                    [T`\Delta G`, 'ganho: quanto a impureza caiu com o corte; a árvore fica com o par (j, s) de maior ganho'],
                  ]}
                />
                <Note>
                  <p>Um nó com 100 sessões: 50 de força bruta e 50 de reconhecimento.</p>
                  <Eq t={T`G(S) = 1 - (0{,}5^2 + 0{,}5^2) = 0{,}5`} />
                  <p>
                    Corte em <code>login_success</code>: à esquerda 50 de força bruta, à direita 50 de reconhecimento. Os dois filhos
                    são puros, <M t={T`G = 0`} />, e o ganho é 0,5 (o máximo possível). Um corte pior, com 40/10 e 10/40:
                  </p>
                  <Eq t={T`G(S_E) = G(S_D) = 1 - (0{,}8^2 + 0{,}2^2) = 0{,}32 \;\Rightarrow\; \Delta G = 0{,}5 - 0{,}32 = 0{,}18`} />
                </Note>
              </Block>

              <Block title="Da árvore à floresta">
                <p>
                  Cada uma das <M t="B = 300" /> árvores é treinada numa amostra bootstrap (sorteio com reposição de <M t="N" />{' '}
                  sessões) e, a cada corte, só pode olhar <M t={T`\lfloor\sqrt{d}\rfloor`} /> features sorteadas:{' '}
                  <M t={T`\lfloor\sqrt{13}\rfloor = 3`} /> no Cowrie e <M t={T`\lfloor\sqrt{7}\rfloor = 2`} /> no Dionaea. A
                  probabilidade final é a média:
                </p>
                <Eq
                  t={T`p_k(\mathbf{x}) = \frac{1}{B}\sum_{b=1}^{B} p_k^{(b)}(\mathbf{x})`}
                  w={[
                    [T`B`, 'número de árvores da floresta (300 no BeeIA)'],
                    [T`b`, 'índice da árvore, de 1 a B'],
                    [T`p_k^{(b)}(\mathbf{x})`, 'probabilidade da classe k segundo a árvore b (o índice entre parênteses não é expoente)'],
                    [T`p_k(\mathbf{x})`, 'probabilidade final da floresta: a média das B árvores'],
                  ]}
                />
                <Note kind="calc">
                  <p>
                    <strong>Quantas sessões ficam fora de cada árvore?</strong> A chance de uma sessão nunca ser sorteada em{' '}
                    <M t="N" /> sorteios é
                  </p>
                  <Eq
                    t={T`\left(1 - \frac{1}{N}\right)^{N} \xrightarrow[N\to\infty]{} e^{-1} \approx 0{,}368,`}
                    w={[
                      [T`N`, 'número de sessões de treino, que é também o número de sorteios do bootstrap'],
                      [T`1 - \tfrac{1}{N}`, 'chance de uma sessão específica não sair em um sorteio'],
                      [T`e`, 'número de Euler (≈ 2,718), base do logaritmo natural'],
                    ]}
                  />
                  <p>o limite fundamental. Com <M t="N = 1600" /> sessões de treino, cerca de 36,8% ficam fora de cada árvore.</p>
                  <p>
                    <strong>Por que a média ajuda?</strong> Se cada árvore tem variância <M t={T`\sigma^2`} /> e duas árvores têm
                    correlação <M t={T`\rho`} />, a variância da média é
                  </p>
                  <Eq t={T`\begin{gathered} \operatorname{Var}\!\left(\frac{1}{B}\sum_b T_b\right) = \rho\,\sigma^2 + \frac{1-\rho}{B}\,\sigma^2 \\[4pt] \xrightarrow[B\to\infty]{}\; \rho\,\sigma^2 \end{gathered}`}
                    w={[
                      [T`T_b`, 'resposta da árvore b, vista como variável aleatória (depende do sorteio do bootstrap)'],
                      [T`\sigma^2`, 'variância da resposta de uma árvore sozinha: o quanto ela muda de um sorteio para outro'],
                      [T`\rho`, 'correlação entre duas árvores (de 0 a 1): o quanto elas erram juntas'],
                      [T`B`, 'número de árvores'],
                    ]}
                  />
                  <p>
                    Mais árvores eliminam a segunda parcela; sortear features por corte diminui <M t={T`\rho`} />. Com{' '}
                    <M t="B=300" />, a segunda parcela já é desprezível.
                  </p>
                </Note>
                <Note kind="beeia">
                  <p>
                    Parâmetros: <code>n_estimators=300</code>, <code>max_features="sqrt"</code>, árvores sem limite de
                    profundidade. Confiança 0,64 quer dizer que, em média, as 300 árvores dão 64% de probabilidade à classe
                    escolhida. No Dionaea real, <code>class_weight="balanced"</code> dá a cada classe peso{' '}
                    <M t={T`w_k = N/(K\,N_k)`} />, em que <M t="N" /> é o total de sessões, <M t="K" /> o número de classes e{' '}
                    <M t="N_k" /> as sessões da classe <M t="k" />: classes raras ganham peso maior, para a classe de 86% não
                    dominar o critério de Gini.
                  </p>
                </Note>
              </Block>
            </Section>

            {/* ─── 5. SVM ──────────────────────────────────────── */}
            <Section
              id="svm"
              n="05"
              title="Máquina de Vetores de Suporte (SVM)"
              intro="A SVM procura a fronteira que deixa a maior folga possível entre as classes. É um problema de otimização com restrições, resolvido com multiplicadores de Lagrange."
            >
              <Block title="O problema de otimização">
                <p>
                  Para duas classes <M t={T`y_i \in \{-1, +1\}`} />, a margem entre os hiperplanos{' '}
                  <M t={T`\mathbf{w}\cdot\varphi(\mathbf{x})+b=\pm 1`} /> é <M t={T`2/\|\mathbf{w}\|`} />. Maximizar a margem é
                  minimizar <M t={T`\|\mathbf{w}\|^2`} />, aceitando folgas <M t={T`\xi_i`} /> com custo <M t="C" />:
                </p>
                <Eq
                  t={T`\begin{gathered} \min_{\mathbf{w},b,\boldsymbol{\xi}} \ \frac{1}{2}\|\mathbf{w}\|^2 + C\sum_{i=1}^{N}\xi_i \\[4pt] \text{sujeito a} \quad y_i\big(\mathbf{w}\cdot\varphi(\mathbf{x}_i)+b\big) \ge 1-\xi_i, \quad \xi_i \ge 0 \end{gathered}`}
                  w={[
                    [T`y_i`, 'rótulo da sessão i, codificado como +1 (uma classe) ou −1 (a outra)'],
                    [T`\varphi(\mathbf{x}_i)`, 'a sessão levada a um espaço de dimensão maior, onde as classes ficam mais fáceis de separar (nunca é calculado explicitamente; ver kernel)'],
                    [T`\mathbf{w}`, 'vetor normal ao hiperplano: define a direção da fronteira'],
                    [T`b`, 'deslocamento (viés): posiciona a fronteira'],
                    [T`\|\mathbf{w}\|`, 'norma (comprimento) de w; a margem é 2/‖w‖, então w pequeno significa margem grande'],
                    [T`\xi_i`, 'folga da sessão i (letra grega “csi”): 0 se ela está do lado certo com folga, positiva se invade a margem ou cai do lado errado'],
                    [T`C`, 'custo de cada folga: C grande pune erros no treino; C pequeno aceita erros em troca de margem maior (C = 10 no BeeIA)'],
                  ]}
                />
                <Note kind="calc">
                  <p>
                    Com o Lagrangiano e as condições de estacionariedade (<M t={T`\partial L/\partial \mathbf{w} = 0`} /> dá{' '}
                    <M t={T`\mathbf{w} = \sum_i \alpha_i y_i \varphi(\mathbf{x}_i)`} />), o problema vira o dual, que só depende de
                    produtos internos:
                  </p>
                  <Eq
                    t={T`\begin{gathered} \max_{\boldsymbol{\alpha}} \ \sum_i \alpha_i - \frac{1}{2}\sum_{i,j}\alpha_i\alpha_j y_i y_j K(\mathbf{x}_i,\mathbf{x}_j) \\[4pt] \text{com} \quad 0 \le \alpha_i \le C, \quad \sum_i \alpha_i y_i = 0 \end{gathered}`}
                    w={[
                      [T`\alpha_i`, 'multiplicador de Lagrange da restrição da sessão i; vira a incógnita do problema'],
                      [T`K(\mathbf{x}_i,\mathbf{x}_j)`, 'kernel: produto interno φ(x_i)·φ(x_j) calculado direto, sem montar φ (o “truque do kernel”)'],
                    ]}
                  />
                  <p>
                    É o mesmo método de multiplicadores de Lagrange do Cálculo 2, generalizado para restrições de desigualdade
                    (condições de Karush-Kuhn-Tucker). Só as sessões com <M t={T`\alpha_i > 0`} />, os vetores de suporte, definem a
                    fronteira.
                  </p>
                </Note>
              </Block>

              <Block title="Kernel RBF: distância vira semelhança">
                <Eq t={T`\begin{gathered} K(\mathbf{x},\mathbf{x}') = \exp\!\left(-\gamma\,\|\mathbf{x}-\mathbf{x}'\|^2\right) \\[4pt] \gamma = \frac{1}{d\cdot\operatorname{Var}(X)} \end{gathered}`}
                  w={[
                    [T`\|\mathbf{x}-\mathbf{x}'\|^2`, 'quadrado da distância euclidiana entre as duas sessões'],
                    [T`\gamma`, 'largura do kernel (letra grega “gama”): γ grande faz a semelhança cair rápido com a distância'],
                    [T`d`, 'número de features (13 no Cowrie)'],
                    [T`\operatorname{Var}(X)`, 'variância de todos os valores da tabela de treino X (≈ 1 depois da normalização)'],
                    [T`\exp(\cdot)`, 'exponencial, e elevado ao argumento'],
                  ]}
                />
                <p>
                  <M t="K" /> vale 1 para sessões idênticas e decai como uma gaussiana com a distância. É por isso que a escala
                  importa tanto (seção 3): o kernel depende de <M t={T`\|\mathbf{x}-\mathbf{x}'\|`} />.
                </p>
                <Note>
                  <p>
                    Com as features normalizadas, <M t={T`\operatorname{Var}(X)\approx 1`} /> e <M t="d=13" />, então{' '}
                    <M t={T`\gamma \approx 1/13 \approx 0{,}077`} />. Duas sessões a distância{' '}
                    <M t={T`\|\mathbf{x}-\mathbf{x}'\|^2 = 13`} /> (cerca de um desvio de diferença em cada feature) têm{' '}
                    <M t={T`K = e^{-1} \approx 0{,}37`} />.
                  </p>
                </Note>
                <Note kind="beeia">
                  <p>
                    <code>SVC(kernel="rbf", C=10, gamma="scale")</code> depois do <code>StandardScaler</code>. Para 4 classes, o
                    scikit-learn treina <M t={T`\binom{4}{2} = 6`} /> SVMs, uma por par de classes, e vota. A probabilidade sai do
                    ajuste de Platt, uma sigmoide sobre a saída da SVM:{' '}
                    <M t={T`P(y=1\mid f) = \frac{1}{1+e^{Af+B}}`} />, em que <M t="f" /> é a distância com sinal da sessão até a
                    fronteira e <M t="A" />, <M t="B" /> são duas constantes ajustadas por regressão logística nos dados de treino.
                  </p>
                </Note>
              </Block>
            </Section>

            {/* ─── 6. XGBOOST ──────────────────────────────────── */}
            <Section
              id="xgboost"
              n="06"
              title="XGBoost: árvores que corrigem o erro da anterior"
              intro="Em vez de árvores independentes, o boosting soma árvores em sequência. Cada nova árvore é escolhida para reduzir a perda que sobrou, usando a derivada primeira e a segunda da perda."
            >
              <Block title="Modelo aditivo e função objetivo">
                <Eq t={T`\begin{gathered} \hat{y}_i^{(t)} = \hat{y}_i^{(t-1)} + \eta\, f_t(\mathbf{x}_i) \\[4pt] \mathcal{L}^{(t)} = \sum_{i=1}^{N} \ell\big(y_i,\ \hat{y}_i^{(t-1)} + f_t(\mathbf{x}_i)\big) + \Omega(f_t) \end{gathered}`}
                  w={[
                    [T`t`, 'número da rodada de boosting (uma árvore nova por rodada, 300 no total)'],
                    [T`\hat{y}_i^{(t)}`, 'previsão para a sessão i depois de t árvores (um número real, o “escore” antes de virar probabilidade)'],
                    [T`f_t`, 'árvore adicionada na rodada t'],
                    [T`\eta`, 'taxa de aprendizado (letra grega “eta”): encolhe cada árvore para o modelo avançar devagar (0,1 no BeeIA)'],
                    [T`\ell(y_i, \hat{y}_i)`, 'perda: mede o quão longe a previsão está do rótulo verdadeiro y_i'],
                    [T`\Omega(f_t)`, 'penalidade de complexidade da árvore nova (definida abaixo)'],
                    [T`\mathcal{L}^{(t)}`, 'função objetivo da rodada t: erro total mais penalidade; a árvore f_t é escolhida para minimizá-la'],
                  ]}
                />
                <Eq
                  t={T`\Omega(f) = \gamma\,T + \frac{\lambda}{2}\sum_{j=1}^{T} w_j^2`}
                  w={[
                    [T`T`, 'número de folhas da árvore'],
                    [T`w_j`, 'valor (peso) da folha j: o quanto ela soma ao escore das sessões que caem nela'],
                    [T`\gamma`, 'custo por folha: desestimula árvores grandes (0 por padrão)'],
                    [T`\lambda`, 'regularização dos pesos (letra grega “lambda”): desestimula folhas com valores extremos (1 por padrão)'],
                  ]}
                />
              </Block>

              <Block title="O passo de Cálculo: expansão de Taylor de 2ª ordem">
                <p>
                  Em torno da previsão atual, com <M t={T`g_i = \partial_{\hat{y}}\,\ell`} /> e{' '}
                  <M t={T`h_i = \partial^2_{\hat{y}}\,\ell`} />:
                </p>
                <Eq
                  t={T`\ell\big(y_i, \hat{y}_i + f\big) \approx \ell(y_i,\hat{y}_i) + g_i\, f + \tfrac{1}{2}\, h_i\, f^2`}
                  w={[
                    [T`f`, 'correção que a árvore nova soma à previsão da sessão i (o “h” da fórmula de Taylor)'],
                    [T`g_i`, 'gradiente: derivada primeira da perda em relação à previsão, calculada na previsão atual'],
                    [T`h_i`, 'hessiana: derivada segunda da perda, também na previsão atual (curvatura)'],
                  ]}
                />
                <p>
                  Numa folha <M t="j" />, todas as sessões recebem o mesmo valor <M t="w_j" />. Somando{' '}
                  <M t={T`G_j = \sum g_i`} /> e <M t={T`H_j = \sum h_i`} /> das sessões da folha, o objetivo da folha é uma parábola em{' '}
                  <M t="w_j" />:
                </p>
                <Eq t={T`\begin{gathered} F(w_j) = G_j\, w_j + \tfrac{1}{2}(H_j+\lambda)\, w_j^2 \\[4pt] F'(w_j) = G_j + (H_j+\lambda)\,w_j = 0 \;\Rightarrow\; w_j^{*} = -\frac{G_j}{H_j+\lambda} \end{gathered}`}
                  w={[
                    [T`G_j,\ H_j`, 'soma dos gradientes e das hessianas das sessões que caem na folha j'],
                    [T`F(w_j)`, 'contribuição da folha j para o objetivo, como função do seu valor w_j (uma parábola)'],
                    [T`w_j^{*}`, 'valor ótimo da folha: o vértice da parábola, onde a derivada se anula'],
                  ]}
                />
                <p>
                  Como <M t={T`F''(w_j) = H_j + \lambda > 0`} />, é mínimo. Substituindo, <M t={T`F(w_j^*) = -\tfrac{1}{2}G_j^2/(H_j+\lambda)`} />, e o
                  ganho de dividir uma folha em esquerda e direita é
                </p>
                <Eq t={T`\begin{aligned} \text{Ganho} = \frac{1}{2}\Bigg[ & \frac{G_E^2}{H_E+\lambda} + \frac{G_D^2}{H_D+\lambda} \\ & - \frac{(G_E+G_D)^2}{H_E+H_D+\lambda}\Bigg] - \gamma \end{aligned}`}
                  w={[
                    [T`G_E, H_E`, 'somas de gradientes e hessianas das sessões que iriam para a folha da esquerda'],
                    [T`G_D, H_D`, 'o mesmo para a folha da direita'],
                    [T`\text{Ganho}`, 'quanto o objetivo diminui ao dividir a folha; o corte só é feito se o ganho for positivo'],
                  ]}
                />
                <Note kind="calc">
                  <p>
                    Com perda logística <M t={T`\ell = -[y\ln p + (1-y)\ln(1-p)]`} /> e <M t={T`p = \sigma(\hat{y}) = 1/(1+e^{-\hat{y}})`} />, a
                    regra da cadeia e <M t={T`\sigma' = \sigma(1-\sigma)`} /> dão
                  </p>
                  <Eq
                    t={T`g = p - y, \qquad h = p\,(1-p).`}
                    w={[
                      [T`y`, 'rótulo verdadeiro: 1 se a sessão é da classe, 0 se não'],
                      [T`\hat{y}`, 'escore atual do modelo (número real qualquer)'],
                      [T`p = \sigma(\hat{y})`, 'escore convertido em probabilidade pela sigmoide σ, que leva ℝ em (0, 1)'],
                      [T`\ln`, 'logaritmo natural'],
                    ]}
                  />
                  <p>No caso de várias classes, a mesma conta vale com a softmax, uma coordenada por classe.</p>
                </Note>
                <Note>
                  <p>
                    Uma folha com 3 sessões, <M t={T`p = 0{,}5`} /> para todas (início do treino) e rótulos <M t={T`y = (1, 1, 0)`} />:
                  </p>
                  <Eq t={T`\begin{gathered} g = (-0{,}5,\,-0{,}5,\,0{,}5) \Rightarrow G = -0{,}5 \\ h = (0{,}25,\, 0{,}25,\, 0{,}25) \Rightarrow H = 0{,}75 \end{gathered}`} />
                  <Eq t={T`\begin{gathered} w^* = -\frac{-0{,}5}{0{,}75 + 1} \approx 0{,}286 \\ \eta\, w^* = 0{,}1 \times 0{,}286 \approx 0{,}029 \end{gathered}`} />
                  <p>A folha empurra levemente a previsão na direção da maioria (classe 1). A taxa <M t={T`\eta`} /> deixa o passo pequeno.</p>
                </Note>
                <Note kind="beeia">
                  <p>
                    <code>n_estimators=300</code>, <code>max_depth=6</code>, <code>learning_rate</code>{' '}
                    <M t={T`\eta = 0{,}1`} />, <code>subsample=0.8</code>, <code>colsample_bytree=0.8</code> e{' '}
                    <M t={T`\lambda = 1`} /> (padrão).
                  </p>
                </Note>
              </Block>
            </Section>

            {/* ─── 7. SEQUÊNCIA ────────────────────────────────── */}
            <Section
              id="sequencia"
              n="07"
              title="LSTM e Transformer: lendo a sessão como sequência"
              intro="As 13 features resumem a sessão e perdem a ordem dos eventos. O experimento do TCC2 testou se uma rede que lê a sequência crua aprende algo melhor."
            >
              <Block title="Como um evento vira vetor">
                <Eq
                  t={T`\mathbf{e}_t = \big[\,E_{\text{tipo}} \,;\, E_{\text{comando}} \,;\, \ln(1+\Delta t)\,\big] \in \mathbb{R}^{32+32+1} = \mathbb{R}^{65}`}
                  w={[
                    [T`t`, 'posição do evento na sessão (1º, 2º, 3º…); aqui t conta eventos, não tempo'],
                    [T`\mathbf{e}_t`, 'vetor que representa o evento t para a rede'],
                    [T`E_{\text{tipo}}`, 'embedding do tipo do evento (conexão, login falho, comando…): 32 números que a rede aprende no treino'],
                    [T`E_{\text{comando}}`, 'embedding do programa executado, como wget ou uname (argumentos descartados): mais 32 números aprendidos'],
                    [T`\Delta t`, 'milissegundos desde o evento anterior'],
                    [T`[\,a \,;\, b\,]`, 'concatenação: os vetores são colocados um depois do outro'],
                  ]}
                />
                <Note kind="calc">
                  <p>
                    Por que <M t={T`\ln(1+x)`} />? Os intervalos vão de ~10 ms (script) a dezenas de segundos (humano). A derivada{' '}
                    <M t={T`\frac{d}{dx}\ln(1+x) = \frac{1}{1+x}`} /> encolhe as diferenças grandes e preserva as pequenas:
                  </p>
                  <Eq t={T`\begin{gathered} \ln 11 \approx 2{,}40, \quad \ln 101 \approx 4{,}62 \\ \ln 10\,001 \approx 9{,}21, \quad \ln 30\,001 \approx 10{,}31 \end{gathered}`} />
                  <p>De 10 ms a 30 s há um fator 3.000, que vira uma faixa de 2,4 a 10,3.</p>
                </Note>
              </Block>

              <Block title="LSTM: memória com portões">
                <Eq
                  t={T`\begin{aligned}
\mathbf{f}_t &= \sigma(W_f[\mathbf{h}_{t-1};\mathbf{e}_t] + \mathbf{b}_f) && \text{(esquecer)} \\
\mathbf{i}_t &= \sigma(W_i[\mathbf{h}_{t-1};\mathbf{e}_t] + \mathbf{b}_i) && \text{(guardar)} \\
\tilde{\mathbf{c}}_t &= \tanh(W_c[\mathbf{h}_{t-1};\mathbf{e}_t] + \mathbf{b}_c) && \text{(candidato)} \\
\mathbf{c}_t &= \mathbf{f}_t \odot \mathbf{c}_{t-1} + \mathbf{i}_t \odot \tilde{\mathbf{c}}_t && \text{(memória)} \\
\mathbf{o}_t &= \sigma(W_o[\mathbf{h}_{t-1};\mathbf{e}_t] + \mathbf{b}_o), \quad \mathbf{h}_t = \mathbf{o}_t \odot \tanh(\mathbf{c}_t) && \text{(saída)}
\end{aligned}`}
                  w={[
                    [T`\mathbf{e}_t`, 'evento t da sessão (vetor de 65 números, acima)'],
                    [T`\mathbf{h}_{t-1}`, 'estado oculto anterior: o “resumo” da sessão até o evento t − 1 (128 números)'],
                    [T`\mathbf{c}_t`, 'memória de longo prazo da célula depois do evento t'],
                    [T`\mathbf{f}_t, \mathbf{i}_t, \mathbf{o}_t`, 'portões de esquecer, guardar e mostrar: vetores com entradas entre 0 (fechado) e 1 (aberto)'],
                    [T`\tilde{\mathbf{c}}_t`, 'candidato a entrar na memória, calculado a partir do evento novo'],
                    [T`W_f, W_i, W_c, W_o`, 'matrizes de pesos aprendidas no treino (uma por portão)'],
                    [T`\mathbf{b}_f, \dots, \mathbf{b}_o`, 'vetores de viés aprendidos'],
                    [
                      T`\sigma(z)`,
                      <>
                        sigmoide, <M t={T`1/(1+e^{-z})`} />: leva qualquer número para (0, 1), por isso serve de “torneira”
                      </>,
                    ],
                    [T`\tanh`, 'tangente hiperbólica: leva qualquer número para (−1, 1)'],
                    [T`\odot`, 'produto elemento a elemento (coordenada por coordenada)'],
                  ]}
                />
                <Note kind="calc">
                  <p>
                    O detalhe que resolve o “desaparecimento do gradiente”: pelo caminho direto da memória,{' '}
                    <M t={T`\partial \mathbf{c}_t / \partial \mathbf{c}_{t-1} = \operatorname{diag}(\mathbf{f}_t)`} />. Na regra da cadeia
                    ao longo de <M t="T" /> passos aparece o produto <M t={T`\prod_t \mathbf{f}_t`} />, que a rede pode manter perto de 1.
                    Numa rede recorrente simples, o produto envolve <M t={T`\tanh' \le 1`} /> repetidas vezes e vai a zero.
                  </p>
                </Note>
                <Note kind="beeia">
                  <p>
                    LSTM bidirecional, 2 camadas de 128 unidades, dropout 0,3. A sessão inteira vira a média dos{' '}
                    <M t={T`\mathbf{h}_t`} /> dos passos válidos (sem o preenchimento), seguida de uma camada linear para as 4 classes.
                  </p>
                </Note>
              </Block>

              <Block title="Transformer: atenção">
                <Eq
                  t={T`\operatorname{Atenção}(Q,K,V) = \operatorname{softmax}\!\left(\frac{QK^{\top}}{\sqrt{d_k}}\right)V`}
                  w={[
                    [T`Q`, 'consultas: uma linha por evento, dizendo “o que este evento procura”'],
                    [T`K`, 'chaves: uma linha por evento, dizendo “o que este evento oferece” (aqui K não é número de classes)'],
                    [T`V`, 'valores: a informação que cada evento repassa'],
                    [T`Q, K, V`, 'as três são obtidas multiplicando os vetores dos eventos por matrizes aprendidas'],
                    [T`K^{\top}`, 'transposta de K; QKᵀ é a tabela de produtos internos entre todos os pares de eventos'],
                    [T`d_k`, 'dimensão de cada consulta/chave (32 no BeeIA)'],
                    [T`\operatorname{softmax}`, 'transforma cada linha da tabela em pesos positivos que somam 1'],
                  ]}
                />
                <p>
                  Cada evento compara sua consulta <M t="Q" /> com a chave <M t="K" /> de todos os outros e faz uma média ponderada
                  dos valores <M t="V" />. O resultado é que o evento <code>wget</code> pode “olhar” para o login bem-sucedido 30
                  eventos antes sem passar pelos 29 do meio.
                </p>
                <Note kind="calc">
                  <p>
                    Por que dividir por <M t={T`\sqrt{d_k}`} />? Se <M t={T`q_i, k_i`} /> são independentes com média 0 e variância
                    1, então <M t={T`\operatorname{Var}(\mathbf{q}\cdot\mathbf{k}) = \sum_{i=1}^{d_k}\operatorname{Var}(q_ik_i) = d_k`} />.
                    Dividir por <M t={T`\sqrt{d_k}`} /> devolve variância 1 e evita que a softmax sature. No BeeIA,{' '}
                    <M t={T`d_{\text{modelo}} = 128`} /> com 4 cabeças: <M t={T`d_k = 32`} /> e <M t={T`\sqrt{32}\approx 5{,}66`} />.
                  </p>
                </Note>
              </Block>

              <Block title="Treino das redes">
                <p>Perda de entropia cruzada com suavização de rótulos <M t={T`\varepsilon = 0{,}05`} />:</p>
                <Eq t={T`\begin{gathered} \tilde{y}_k = (1-\varepsilon)\,y_k + \frac{\varepsilon}{K} \\[4pt] \mathcal{L} = -\sum_{k=1}^{K}\tilde{y}_k \ln p_k, \qquad \frac{\partial \mathcal{L}}{\partial z_k} = p_k - \tilde{y}_k \end{gathered}`}
                  w={[
                    [T`y_k`, 'rótulo verdadeiro em forma de vetor: 1 na classe certa e 0 nas outras'],
                    [T`\varepsilon`, 'intensidade da suavização (letra grega “épsilon”), 0,05'],
                    [T`\tilde{y}_k`, 'alvo suavizado que a rede tenta imitar'],
                    [T`z_k`, 'saída bruta da rede para a classe k (o “logit”, antes da softmax)'],
                    [
                      T`p_k`,
                      <>
                        probabilidade prevista para a classe k, <M t={T`p_k = e^{z_k} / \sum_j e^{z_j}`} /> (softmax)
                      </>,
                    ],
                    [T`\mathcal{L}`, 'perda de uma sessão: pequena quando a rede dá probabilidade alta à classe certa'],
                  ]}
                />
                <p>
                  Com <M t="K=4" />, o alvo da classe certa é 0,9625 e o das outras, 0,0125: a rede não é incentivada a ter certeza
                  absoluta. A última igualdade sai da derivada da softmax <M t={T`p_k = e^{z_k}/\sum_j e^{z_j}`} />. O otimizador é o
                  AdamW (taxa <M t={T`10^{-3}`} />, decaimento de pesos <M t={T`10^{-4}`} />), com taxa em cosseno
                </p>
                <Eq
                  t={T`\eta_t = \frac{\eta_0}{2}\left(1 + \cos\frac{\pi t}{T}\right)`}
                  w={[
                    [T`\eta_t`, 'taxa de aprendizado na época t (tamanho do passo do gradiente)'],
                    [T`\eta_0`, 'taxa inicial, 10⁻³'],
                    [T`t`, 'época atual (uma passada completa pelos dados de treino)'],
                    [T`T`, 'número total de épocas (30); a taxa desce suavemente de η₀ até 0'],
                  ]}
                />
                <p>e norma do gradiente limitada a 1.</p>
              </Block>
            </Section>

            {/* ─── 8. MÉTRICAS ─────────────────────────────────── */}
            <Section
              id="metricas"
              n="08"
              title="Como medimos o acerto"
              intro="Acurácia sozinha engana quando uma classe domina, e no tráfego real uma classe domina sempre. Por isso o critério de escolha é o F1-macro."
            >
              <Block title="Precisão, revocação e F1">
                <p>Para cada classe <M t="k" />, com verdadeiros positivos (VP), falsos positivos (FP) e falsos negativos (FN):</p>
                <Eq t={T`\begin{gathered} P_k = \frac{VP}{VP+FP}, \qquad R_k = \frac{VP}{VP+FN} \\[4pt] F1_k = \frac{2\,P_k R_k}{P_k + R_k} = \left(\frac{P_k^{-1}+R_k^{-1}}{2}\right)^{-1} \end{gathered}`}
                  w={[
                    [T`VP`, 'verdadeiros positivos: sessões da classe k que o modelo chamou de k'],
                    [T`FP`, 'falsos positivos: sessões de outra classe que o modelo chamou de k (alarme falso)'],
                    [T`FN`, 'falsos negativos: sessões da classe k que o modelo chamou de outra coisa (ataque perdido)'],
                    [T`P_k`, 'precisão: quando o modelo diz “k”, com que frequência acerta'],
                    [T`R_k`, 'revocação (recall): de todas as sessões k, quantas o modelo encontrou'],
                    [T`F1_k`, 'média harmônica de P_k e R_k, entre 0 e 1'],
                  ]}
                />
                <Eq
                  t={T`\text{F1-macro} = \frac{1}{K}\sum_{k=1}^{K} F1_k`}
                  w={[[T`K`, 'número de classes; cada classe pesa igual, seja ela comum ou rara']]}
                />
                <p>
                  O F1 é a média harmônica de precisão e revocação. Ela pune o desequilíbrio: com <M t="P=1" /> e{' '}
                  <M t={T`R=0{,}1`} />, a média aritmética seria 0,55, mas <M t={T`F1 = 0{,}2/1{,}1 \approx 0{,}18`} />.
                </p>
                <Note>
                  <p>
                    Num conjunto com 98,6% de força bruta (a proporção prevista no Cowrie real), um “modelo” que sempre responde
                    força bruta tem acurácia 98,6%, mas
                  </p>
                  <Eq t={T`\begin{gathered} F1_{\text{bf}} = \frac{2 \cdot 0{,}986 \cdot 1}{0{,}986 + 1} \approx 0{,}993, \qquad F1_{\text{outras}} = 0 \\[4pt] \Rightarrow\; \text{F1-macro} = \frac{0{,}993 + 0 + 0 + 0}{4} \approx 0{,}25 \end{gathered}`} />
                  <p>O F1-macro denuncia o modelo inútil; a acurácia, não. Exemplo ilustrativo.</p>
                </Note>
              </Block>

              <Block title="Validação cruzada estratificada (k = 5) e variação entre execuções">
                <p>
                  O treino é dividido em 5 partes com a mesma proporção de classes. O modelo treina em 4 e mede na quinta, 5 vezes,
                  e o resultado é a média. Para saber se uma diferença entre modelos é real, cada experimento foi repetido com
                  sementes aleatórias diferentes:
                </p>
                <Eq t={T`\bar{F} = \frac{1}{n}\sum_{r=1}^{n} F_r, \qquad s = \sqrt{\frac{1}{n-1}\sum_{r=1}^{n}(F_r - \bar{F})^2}`}
                  w={[
                    [T`n`, 'número de execuções do experimento (30 na comparação dos algoritmos)'],
                    [T`r`, 'índice da execução; cada uma usa uma semente aleatória diferente'],
                    [T`F_r`, 'F1-macro obtido na execução r'],
                    [T`\bar{F}`, 'F1-macro médio, o número que aparece nas tabelas'],
                    [T`s`, 'desvio padrão amostral (divide por n − 1): o “±” das tabelas'],
                  ]}
                />
                <Note kind="calc" label="Teste de diferença (cálculo nosso)">
                  <p>
                    Com ambiguidade 0,6 e <M t="n=30" /> execuções, SVM teve 0,9281 ± 0,0056 e Random Forest 0,9265 ± 0,0058. A
                    estatística de Welch compara duas médias levando em conta o desvio de cada uma:
                  </p>
                  <Eq
                    t={T`t = \frac{\bar{F}_1 - \bar{F}_2}{\sqrt{s_1^2/n_1 + s_2^2/n_2}}`}
                    w={[
                      [T`\bar{F}_1, \bar{F}_2`, 'médias dos dois modelos (SVM e Random Forest)'],
                      [T`s_1, s_2`, 'desvios padrão de cada um'],
                      [T`n_1, n_2`, 'número de execuções de cada um (30)'],
                      [T`t`, 'diferença entre as médias medida em “erros padrão”; |t| acima de ~2 indica diferença real'],
                    ]}
                  />
                  <p>Com os números:</p>
                  <Eq t={T`\begin{gathered} t = \frac{0{,}9281 - 0{,}9265}{\sqrt{\dfrac{0{,}0056^2}{30} + \dfrac{0{,}0058^2}{30}}} \\[4pt] = \frac{0{,}0016}{0{,}00147} \approx 1{,}09 \end{gathered}`} />
                  <p>
                    bem abaixo de ~2, o valor usual para 5% de significância. A diferença é compatível com acaso: os modelos
                    empatam.
                  </p>
                </Note>
              </Block>

              <Block title="Concordância entre revisores: kappa de Cohen">
                <p>
                  Para validar com tráfego real, dois revisores rotularam as mesmas sessões sem ver a resposta do modelo. Concordar
                  por acaso é fácil quando uma classe domina, então se desconta a concordância esperada ao acaso:
                </p>
                <Eq
                  t={T`\kappa = \frac{p_o - p_e}{1 - p_e}, \qquad p_e = \sum_{k} p_{1k}\, p_{2k}`}
                  w={[
                    [T`\kappa`, 'kappa (letra grega “capa”): 1 é concordância perfeita, 0 é o que se esperaria ao acaso'],
                    [T`p_o`, 'concordância observada: fração das sessões em que os dois revisores deram o mesmo rótulo'],
                    [T`p_{1k},\ p_{2k}`, 'fração das sessões que o revisor 1 e o revisor 2, cada um, colocaram na classe k'],
                    [T`p_e`, 'concordância esperada ao acaso: a chance de os dois coincidirem rotulando de forma independente'],
                  ]}
                />
                <Note kind="beeia">
                  <p>
                    Cowrie: <M t={T`p_o = 0{,}896`} /> e <M t={T`\kappa = 0{,}82`} />. Isolando na fórmula,{' '}
                    <M t={T`p_e = (p_o - \kappa)/(1-\kappa) \approx 0{,}42`} /> (cálculo nosso). Dionaea:{' '}
                    <M t={T`p_o = 0{,}415`} /> e <M t={T`\kappa = 0{,}29`} />, concordância fraca (seção 11).
                  </p>
                </Note>
              </Block>
            </Section>

            {/* ─── 9. LABORATÓRIO ──────────────────────────────── */}
            <Section
              id="laboratorio"
              n="09"
              title="Resultados no laboratório (dados sintéticos)"
              intro="Antes de haver ataques reais, o modelo foi treinado com sessões geradas por um simulador. O problema é que o simulador gera classes fáceis demais."
            >
              <Block title="O 1,00 do TCC1 e a ambiguidade controlada">
                <p>
                  Com o gerador original, as 4 classes se separam por três flags (<code>login_success</code>,{' '}
                  <code>has_reverse_shell</code>, <code>has_wget_curl</code>). Random Forest e XGBoost tiveram F1-macro 1,0000 e o RF
                  não errou nenhuma das 400 sessões de teste. Isso mede a capacidade de reconstruir o <code>if/else</code> do
                  gerador, não de reconhecer ataques. O TCC2 passou a injetar ambiguidade com um parâmetro{' '}
                  <M t={T`a \in [0,1]`} />, em que <M t="a=0" /> reproduz o dado original e <M t="a=1" /> é o máximo de
                  ambiguidade. Cada mecanismo abaixo acontece com probabilidade proporcional a <M t="a" />:
                </p>
                <Table
                  head={['Mecanismo', 'Probabilidade por sessão']}
                  rows={[
                    ['Força bruta curta (4 a 20 tentativas em vez de 60 a 300)', <M t={T`0{,}30\,a`} />],
                    ['Força bruta que acerta a senha e sai sem comandos', <M t={T`0{,}25\,a`} />],
                    ['Injeção sem reverse shell (persistência via crontab)', <M t={T`0{,}30\,a`} />],
                    ['Reconhecimento que também baixa uma ferramenta', <M t={T`0{,}30\,a`} />],
                    ['Download que também abre canal de retorno', <M t={T`0{,}25\,a`} />],
                    ['Sessão truncada logo após a conexão (qualquer classe)', <M t={T`0{,}15\,a`} />],
                    ['Rótulo trocado por outra classe (sobre o total)', <M t={T`0{,}05\,a`} />],
                  ]}
                  caption="Fonte: data_pipeline/generate_logs.py."
                />
                <Note kind="calc" label="Teto teórico (cálculo nosso)">
                  <p>
                    Como uma fração <M t={T`0{,}05\,a`} /> dos rótulos é trocada antes da divisão treino/teste, nem um classificador
                    perfeito acerta mais que <M t={T`1 - 0{,}05\,a`} /> das sessões de teste: 97% em <M t={T`a=0{,}6`} />, 95% em{' '}
                    <M t="a=1" />.
                  </p>
                </Note>
              </Block>

              <Block title="F1-macro × ambiguidade">
                <NoiseChart />
                <Table
                  head={['Ambiguidade', 'Random Forest', 'SVM', 'XGBoost']}
                  numCols={[0, 1, 2, 3]}
                  rows={NOISE.map((n, i) => [fmt(n, 1), ...SERIES.map((s) => fmt(s.v[i]))])}
                  caption="Média de 7 execuções por ponto (ml/experiments/results/report.md). Eixo vertical do gráfico começa em 0,88."
                />
                <p>
                  A queda é monotônica, suave e igual nos três algoritmos: em média cerca de 0,11 de F1 por unidade de ambiguidade
                  (de 1,00 em <M t="a=0" /> para ~0,89 em <M t="a=1" />). A dificuldade está no dado, não no algoritmo.
                </p>
              </Block>

              <Block title="Comparação dos três algoritmos (ambiguidade 0,6, 30 execuções)">
                <Table
                  head={['Modelo', 'F1-macro médio', 'Desvio padrão']}
                  numCols={[1, 2]}
                  rows={[
                    ['SVM (normalizada)', '0,9281', '0,0056'],
                    ['Random Forest', '0,9265', '0,0058'],
                    ['XGBoost', '0,9265', '0,0063'],
                  ]}
                />
                <p>
                  Empate técnico (seção 8). O Random Forest fica em produção pelo custo: classifica em tempo real numa instância
                  t3.micro com 1 GiB de RAM.
                </p>
              </Block>

              <Block title="Curva de aprendizado e ablação">
                <Table
                  head={['Sessões por classe', 'F1-macro (RF)', 'Desvio']}
                  numCols={[0, 1, 2]}
                  rows={[
                    ['25', '0,9086', '0,0272'],
                    ['50', '0,9128', '0,0092'],
                    ['100', '0,9239', '0,0085'],
                    ['250', '0,9252', '0,0060'],
                    ['500', '0,9237', '0,0041'],
                    ['1.000', '0,9278', '0,0020'],
                  ]}
                  caption="Ambiguidade 0,6, 5 execuções por ponto."
                />
                <p>
                  O desempenho satura entre 100 e 250 sessões por classe: de 250 para 1.000 o ganho é 0,003, dentro do desvio. O
                  desvio cai com mais dados, como esperado de uma média. Gerar mais dado sintético não resolve; o gargalo é a
                  qualidade das features e do dado.
                </p>
                <p>
                  Na ablação, removendo uma feature por vez, só <code>session_duration_s</code> tem efeito mensurável (
                  <M t={T`\Delta F1 = -0{,}0188`} />). As outras ficam entre −0,0010 e +0,0002.
                </p>
                <Note kind="warn">
                  <p>
                    Isso não quer dizer que doze features são inúteis. Quando duas carregam a mesma informação (por exemplo{' '}
                    <code>command_count</code> e <code>command_rate_per_min</code>), tirar uma não muda nada porque a outra cobre. É
                    redundância, não irrelevância.
                  </p>
                </Note>
              </Block>

              <Block title="Features escritas à mão × sequência crua">
                <Table
                  head={['Classe', 'LSTM', 'Transformer', 'Random Forest']}
                  numCols={[1, 2, 3]}
                  rows={[
                    ['brute_force', '0,9404', '0,9356', '0,9202'],
                    ['command_injection', '0,9276', '0,9292', '0,9158'],
                    ['malware_download', '0,9246', '0,9257', '0,9173'],
                    ['recon', '0,9586', '0,9585', '0,9476'],
                    { cells: ['F1-macro', '0,9378', '0,9373', '0,9252'], total: true },
                    ['Tempo de treino', '150 min', '497 min', 'segundos'],
                    ['Parâmetros', '~350 mil', '~630 mil', '—'],
                  ]}
                  caption="40.000 sessões com ambiguidade 0,6 (27.200 treino, 4.800 validação, 8.000 teste), mesmo split para os três."
                />
                <p>
                  As redes ganham em todas as classes, mas só 1,3 ponto percentual, a um custo de horas. LSTM e Transformer empatam
                  (diferença de 0,0005).
                </p>
                <Note kind="warn">
                  <p>
                    É uma execução de cada rede. Com o desvio de ±0,0058 do Random Forest entre sementes, a vantagem de 0,0126 é
                    sugestiva, mas não está estatisticamente estabelecida. Este experimento está no banner, não no artigo.
                  </p>
                </Note>
              </Block>
            </Section>

            {/* ─── 10. REAL ────────────────────────────────────── */}
            <Section
              id="real"
              n="10"
              title="No tráfego real"
              intro="O BeeIA está na AWS desde 22/08/2026, exposto à internet 24 horas por dia. A partir de 06/09 cada sessão é gravada no banco."
            >
              <div className="pf-bx-kpis">
                <div>
                  <strong>82.166</strong>
                  <span>sessões de ataque</span>
                </div>
                <div>
                  <strong>12.037</strong>
                  <span>endereços IP</span>
                </div>
                <div>
                  <strong>151</strong>
                  <span>países</span>
                </div>
                <div>
                  <strong>85,8%</strong>
                  <span>contra SSH e Telnet</span>
                </div>
              </div>

              <Block title="Classe prevista por honeypot (06/09 a 12/11/2026)">
                <Table
                  head={['Classe prevista', 'Sessões', '%', 'Confiança média']}
                  numCols={[1, 2, 3]}
                  rows={[
                    { group: 'Cowrie: 70.534 sessões, 5.887 IPs (modelo sintético)' },
                    ['brute_force', '69.550', '98,6', '0,64'],
                    ['recon', '953', '1,4', '0,72'],
                    ['malware_download', '26', '< 0,1', '0,63'],
                    ['command_injection', '5', '< 0,1', '0,30'],
                    { group: 'Dionaea: 11.632 sessões, 6.624 IPs (modelo retreinado)' },
                    ['service_probe', '11.161', '96,0', '0,89'],
                    ['credential_bruteforce', '209', '1,8', '0,86'],
                    ['connection_flood', '152', '1,3', '0,92'],
                    ['port_scan', '64', '0,6', '0,78'],
                    ['malware_download', '34', '0,3', '0,79'],
                    ['exploit_attempt', '12', '0,1', '0,59'],
                  ]}
                  caption="Artigo v9, Tabela 3."
                />
                <p>
                  No Cowrie, as sessões duram em média 12,6 s, com 0,1 comando por sessão. Houve 1.126 logins aceitos, mas só 37 usos
                  de wget/curl, um download e nenhum reverse shell: predominam robôs de baixa sofisticação. O pico foi de 15.833
                  sessões do Cowrie em 28/10. O gráfico diário do artigo usa escala logarítmica,{' '}
                  <M t={T`y = \log_{10}(\text{sessões})`} />, porque o Cowrie fica na faixa de <M t={T`10^3`} /> por dia e o Dionaea
                  na de <M t={T`10^2`} />.
                </p>
              </Block>

              <Block title="O colapso do modelo sintético do Dionaea">
                <p>
                  Aplicado a 14 dias de captura (112.364 eventos de 1.576 IPs, 22/08 a 06/09), o modelo que tinha F1-macro 1,00 no
                  laboratório colocou 99,2% das sessões numa única classe e nunca previu duas das quatro.
                </p>
                <Table
                  head={['Feature', 'No treino sintético', 'No tráfego real']}
                  rows={[
                    ['connection_count', 'máximo 9', 'máximo 11.004 (média 53)'],
                    ['login_attempt_count', 'máximo 1', 'máximo 696 (média 11,9)'],
                    ['has_shellcode', '40% das sessões', 'sempre 0'],
                    ['has_download', '20% das sessões', '18 em 112 mil conexões'],
                  ]}
                  caption="Deslocamento de distribuição (Docs/artigo-tcc2-consolidado.md, 5.6.2)."
                />
                <Note kind="calc">
                  <p>
                    Aqui entra a “função constante por partes” da seção 4. Uma árvore treinada com no máximo 9 conexões tem cortes
                    só até 9; para qualquer <M t={T`x > 9`} /> a resposta é a mesma. O modelo não erra por falta de capacidade: ele
                    não tem como extrapolar, e as duas features que definiam <code>exploit_attempt</code> e{' '}
                    <code>malware_download</code> nem aparecem no log real.
                  </p>
                </Note>
              </Block>

              <Block title="Rótulos por regras, com limiares tirados dos dados">
                <p>
                  Tráfego real não vem rotulado. As sessões do Dionaea foram rotuladas por uma função definida por partes, em ordem
                  de precedência (a primeira condição verdadeira vence):
                </p>
                <Eq
                  t={T`\text{rótulo}(\mathbf{x}) = \begin{cases}
\texttt{malware\_download} & \text{se houve download de binário} \\
\texttt{exploit\_attempt} & \text{se houve requisição DCERPC} \\
\texttt{credential\_bruteforce} & \text{se logins} \ge 5 \\
\texttt{port\_scan} & \text{se portas distintas} \ge 2 \\
\texttt{connection\_flood} & \text{se conexões} \ge 100 \\
\texttt{service\_probe} & \text{caso contrário}
\end{cases}`}
                />
                <p>
                  Os limiares não foram chutados. O tráfego real é bimodal: <code>connection_count</code> tem mediana 1 e percentil
                  90 igual a 114; <code>login_attempt_count</code> tem percentil 90 igual a 2 e percentil 95 igual a 123. Entre os
                  dois modos há um vale, e os limiares 5 e 100 ficam nele. Já <code>unique_ports</code> tem percentil 99 igual a 1,
                  então tocar 2 portas já é exceção.
                </p>
              </Block>

              <Block title="O teste decisivo: o modelo aprende comportamento ou só a regra?">
                <p>
                  Como os rótulos vêm de regras sobre as próprias features, um F1 alto poderia ser só o modelo redescobrindo a regra.
                  Por isso o modelo foi treinado de novo sem as features que definem os rótulos (contagem de logins e indicador de
                  download):
                </p>
                <Table
                  head={['Classe', 'Com as features da regra', 'Só comportamento', 'Sessões']}
                  numCols={[1, 2, 3]}
                  rows={[
                    ['credential_bruteforce', '0,993', '0,955', '205'],
                    ['port_scan', '0,957', '0,957', '11'],
                    ['connection_flood', '0,990', '0,933', '53'],
                    ['malware_download', '0,941', '0,788', '18'],
                    ['service_probe', '0,996', '0,993', '1.804'],
                    ['exploit_attempt', '0,333', '0,333', '9'],
                    { cells: ['F1-macro', '0,868', '0,826', ''], total: true },
                  ]}
                  caption="Validação cruzada estratificada (k = 5) sobre 2.100 sessões reais do Dionaea."
                />
                <Note kind="beeia">
                  <p>
                    O F1-macro cai só 0,042. A força bruta é reconhecida com F1 0,955 sem o modelo ver a contagem de logins, só pelo
                    ritmo e volume das conexões; 13 dos 18 downloads são detectados sem o modelo saber que houve download. O
                    comportamento carrega sinal próprio. O ponto fraco é <code>exploit_attempt</code>: 2 acertos em 9, porque o
                    sinal está nas chamadas DCERPC, que ainda não viraram feature.
                  </p>
                </Note>
              </Block>
            </Section>

            {/* ─── 11. REVISÃO CEGA ────────────────────────────── */}
            <Section
              id="revisao"
              n="11"
              title="Revisão humana cega"
              intro="Para medir o acerto real, 200 sessões foram sorteadas do banco (sem interseção com o treino) e rotuladas pelos dois autores, cada um sem ver a resposta do modelo nem a do outro."
            >
              <Note kind="warn">
                <p>
                  Apurada em 01/12/2026, ainda não está no artigo. A amostra não é proporcional (cada classe prevista teve piso de 10
                  sessões), então estes números não se estendem direto ao total coletado. Sessões em que os revisores discordam
                  ficam fora das métricas.
                </p>
              </Note>

              <Block title="Cowrie: 134 sessões, modelo sintético">
                <p>
                  Concordância de 89,6% e <M t={T`\kappa = 0{,}82`} />: o gabarito é confiável. Em 73 das 120 sessões com consenso
                  (61%), os dois marcaram <code>fora_da_taxonomia</code>: sessões que abrem e fecham a conexão sem tentar login.
                  Nenhuma classe do laboratório descreve isso, e o modelo chamou as 73 de força bruta.
                </p>
                <Table
                  head={['Tratamento de fora_da_taxonomia', 'Sessões', 'Acurácia', 'F1-macro']}
                  numCols={[1, 2, 3]}
                  rows={[
                    ['Excluída do cálculo', '47', '97,9%', '0,619'],
                    ['Contada como classe real', '120', '38,3%', '0,350'],
                  ]}
                />
                <p>
                  Contando essas sessões, a precisão de <code>brute_force</code> cai para 0,371: quase dois terços do que o modelo
                  chama de força bruta não é força bruta. Esse é o primeiro ajuste do retreino com dados reais: criar uma classe para
                  conexões sem login.
                </p>
              </Block>

              <Block title="Dionaea: 65 sessões, modelo retreinado">
                <p>
                  Concordância de 41,5% e <M t={T`\kappa = 0{,}29`} /> (fraca). A maior parte das 38 discordâncias é{' '}
                  <code>fora_da_taxonomia</code> contra <code>service_probe</code>: os revisores usaram critérios diferentes. Nas 27
                  sessões com consenso, acurácia 77,8% e F1-macro 0,566, com <code>credential_bruteforce</code> em 0,947 e{' '}
                  <code>connection_flood</code> em 0,818. Esses números só terão valor depois que as discordâncias forem resolvidas em
                  conjunto.
                </p>
              </Block>
            </Section>

            {/* ─── 12. LIMITES ─────────────────────────────────── */}
            <Section id="limites" n="12" title="Limitações e próximos passos">
              <Block>
                <ul>
                  <li>
                    <strong>Cowrie ainda roda o modelo sintético.</strong> Falta uma classe para conexões sem login (61% da amostra
                    revisada) e mais de um rótulo por sessão, porque um ataque real entra, investiga e baixa na mesma sessão.
                  </li>
                  <li>
                    <strong>exploit_attempt com F1 0,333.</strong> Precisa de features das chamadas DCERPC do Windows.
                  </li>
                  <li>
                    <strong>Revisão cega do Dionaea.</strong> Resolver as 38 discordâncias e definir antes o critério de{' '}
                    <code>fora_da_taxonomia</code>.
                  </li>
                  <li>
                    <strong>Redes de sequência.</strong> Repetir LSTM e Transformer com várias sementes para afirmar ou descartar os
                    +1,3 ponto percentual.
                  </li>
                  <li>
                    <strong>Defesa ativa.</strong> A IA, que hoje gera relatórios, passará a aplicar bloqueios e regras de firewall
                    em servidores reais a partir do que os honeypots capturam.
                  </li>
                </ul>
              </Block>
              <div className="pf-bx-foot">
                <Link to="/referencias" className="pf-btn pf-btn-primary">
                  <FiBookOpen /> Ver as referências
                </Link>
                <Link to="/projects" className="pf-btn pf-btn-ghost">
                  <FiArrowLeft /> Projetos
                </Link>
              </div>
            </Section>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default BeeiaInside;
