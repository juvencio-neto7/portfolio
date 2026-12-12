import { useState, useRef, useEffect } from "react";

// ===== EDITE AQUI =====
// Foto: já está embutida no final deste arquivo (constante FOTO_URL)
const NOME = "Juvêncio Neto";
const CARGO = "Desenvolvedor"; // ajuste para a sua área

const SECOES = {
  sobre: {
    arquivo: "cat sobre.txt",
    linhas: ["Sou estudante de Engenharia da Computação, gosto de pensar em soluções para desafios e estou sempre buscando aprender novas tecnologias e habilidades."],
  },
  habilidades: {
    arquivo: "ls habilidades/",
    linhas: [], // as habilidades ficam na lista HABILIDADES, mais abaixo no arquivo
  },
  projetos: {
    arquivo: "ls -l projetos/",
    linhas: [
      "Projeto Sebrae Supernova/",
      "Central de Atendimento Ceuma/",
    ],
  },
  contato: {
    arquivo: "cat contato.txt",
    linhas: ["email:    juvencioneto05@gmail.com", "github:   github.com/juvencio-neto7", "linkedin: linkedin.com/in/juvêncio-neto"],
  },
};
// ======================

const COMANDOS = [...Object.keys(SECOES), "ajuda", "limpar"];

const css = `
.term{min-height:100vh;background:#300a24;color:#eeeeec;padding:16px;font-family:'Ubuntu Mono','DejaVu Sans Mono',Consolas,monospace;font-size:17px;line-height:1.5}
.janela{max-width:860px;margin:0 auto;border:1px solid #5e3b52;border-radius:10px 10px 0 0;overflow:hidden}
.barra{background:#3c3b37;text-align:center;padding:6px;font-size:14px}
.corpo{padding:20px}
.topo{display:flex;flex-wrap:wrap;gap:24px;align-items:center;margin:12px 0 24px}
.foto{width:180px;height:180px;border:2px dashed #8ae234;display:flex;align-items:center;justify-content:center;color:#ad7fa8;object-fit:cover;flex-shrink:0}
img.foto{border-style:solid}
.nome{font-size:clamp(32px,7vw,52px);font-weight:700;line-height:1.1;margin:0}
.user{color:#8ae234;font-weight:700}
.path{color:#729fcf;font-weight:700}
.saida{white-space:pre-wrap;overflow-wrap:anywhere;margin:4px 0 18px}
.menu{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:20px}
.menu button{font:inherit;background:transparent;color:#fce94f;border:1px solid #5e3b52;border-radius:4px;padding:2px 12px;cursor:pointer}
.menu button:hover,.menu button:focus-visible{background:#fce94f;color:#300a24}
.linha{display:flex;gap:8px}
.linha input{flex:1;min-width:0;font:inherit;background:transparent;border:0;outline:0;color:inherit;caret-color:#8ae234}
.linha:focus-within{background:#46163a}
.galeria{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;margin:4px 0 22px}
.galeria figure{margin:0;border:1px solid #5e3b52;border-radius:6px;overflow:hidden;background:#2a0a20}
.galeria svg{display:block;width:100%;height:auto}
.galeria figcaption{padding:8px 12px;border-top:1px solid #5e3b52;font-size:15px}
.skills{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:12px;margin:4px 0 22px}
.skill{display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px 6px 8px;border:1px solid #5e3b52;border-radius:6px;background:#2a0a20;font-size:15px}
.skill:hover{border-color:#8ae234}
.skill svg{width:56px;height:56px}
`;

// Ícones simples e originais (64x64), um por habilidade
const T = { fontFamily: "monospace", fontWeight: 700, textAnchor: "middle" };

const CAMINHO_COBRA = "M18 52C4 44 8 34 22 31C38 28 34 13 22 12";
const Cobra = ({ cor, giro }) => (
  <g transform={giro}>
    <path d={CAMINHO_COBRA} fill="none" stroke="#300a24" strokeWidth="12" strokeLinecap="round" />
    <path d={CAMINHO_COBRA} fill="none" stroke={cor} strokeWidth="8" strokeLinecap="round" />
    <circle cx="22" cy="12" r="6.5" fill={cor} />
    <circle cx="20" cy="10" r="1.6" fill="#300a24" />
    <path d="M28 13h5l2-2M33 13l2 2" fill="none" stroke="#ef2929" strokeWidth="1.5" strokeLinecap="round" />
  </g>
);
const IconePython = () => (
  <svg viewBox="0 0 64 64" role="img" aria-label="Duas cobras, uma azul e uma amarela">
    <Cobra cor="#729fcf" />
    <Cobra cor="#fce94f" giro="rotate(180 32 32)" />
  </svg>
);
const IconeReact = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <g fill="none" stroke="#729fcf" strokeWidth="2.5">
      <ellipse cx="32" cy="32" rx="26" ry="10" />
      <ellipse cx="32" cy="32" rx="26" ry="10" transform="rotate(60 32 32)" />
      <ellipse cx="32" cy="32" rx="26" ry="10" transform="rotate(120 32 32)" />
    </g>
    <circle cx="32" cy="32" r="4.5" fill="#729fcf" />
  </svg>
);
const IconeJavaScript = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <rect x="6" y="6" width="52" height="52" rx="6" fill="#fce94f" />
    <text x="32" y="44" fill="#300a24" fontSize="26" {...T}>JS</text>
  </svg>
);
const IconeHtml = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <g fill="none" stroke="#fcaf3e" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20,18 6,32 20,46" />
      <polyline points="44,18 58,32 44,46" />
      <line x1="36" y1="12" x2="28" y2="52" />
    </g>
  </svg>
);
const IconeCss = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <circle cx="23" cy="25" r="14" fill="#ad7fa8" opacity=".85" />
    <circle cx="41" cy="25" r="14" fill="#729fcf" opacity=".85" />
    <circle cx="32" cy="41" r="14" fill="#8ae234" opacity=".85" />
  </svg>
);
const IconeGit = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <g fill="none" stroke="#fcaf3e" strokeWidth="3.5" strokeLinecap="round">
      <line x1="20" y1="10" x2="20" y2="54" />
      <path d="M20 42c0-14 24-8 24-22" />
    </g>
    <g fill="#300a24" stroke="#fcaf3e" strokeWidth="3.5">
      <circle cx="20" cy="12" r="5" /><circle cx="20" cy="52" r="5" /><circle cx="44" cy="18" r="5" />
    </g>
  </svg>
);
const IconeLinux = () => (
  <svg viewBox="0 0 64 64" role="img" aria-label="Pinguim">
    <g fill="#3b3f45" stroke="#888a85" strokeWidth="1.5">
      <ellipse cx="14" cy="38" rx="5" ry="12" transform="rotate(15 14 38)" />
      <ellipse cx="50" cy="38" rx="5" ry="12" transform="rotate(-15 50 38)" />
      <ellipse cx="32" cy="36" rx="18" ry="22" />
    </g>
    <ellipse cx="32" cy="41" rx="11" ry="15" fill="#eeeeec" />
    <g fill="#eeeeec"><circle cx="26" cy="24" r="4" /><circle cx="38" cy="24" r="4" /></g>
    <g fill="#300a24"><circle cx="27" cy="24.5" r="1.7" /><circle cx="37" cy="24.5" r="1.7" /></g>
    <polygon points="27.5,29 36.5,29 32,35" fill="#fcaf3e" />
    <g fill="#fcaf3e"><ellipse cx="24" cy="58.5" rx="7" ry="3" /><ellipse cx="40" cy="58.5" rx="7" ry="3" /></g>
  </svg>
);
const IconeGitHub = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <circle cx="32" cy="32" r="27" fill="#46163a" stroke="#eeeeec" strokeWidth="3" />
    <g fill="none" stroke="#eeeeec" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <line x1="23" y1="25" x2="23" y2="39" />
      <path d="M41 39V28q0-6-6-6h-5" />
      <path d="M33 17l-4 5 4 5" />
    </g>
    <g fill="#46163a" stroke="#eeeeec" strokeWidth="3">
      <circle cx="23" cy="21" r="4" /><circle cx="23" cy="43" r="4" /><circle cx="41" cy="43" r="4" />
    </g>
  </svg>
);

// Para adicionar uma habilidade, inclua uma linha aqui
const HABILIDADES = [
  { nome: "Python", Icone: IconePython },
  { nome: "React", Icone: IconeReact },
  { nome: "JavaScript", Icone: IconeJavaScript },
  { nome: "HTML", Icone: IconeHtml },
  { nome: "CSS", Icone: IconeCss },
  { nome: "Git", Icone: IconeGit },
  { nome: "GitHub", Icone: IconeGitHub },
  { nome: "Linux", Icone: IconeLinux },
];

function Habilidades() {
  return (
    <div className="skills">
      {HABILIDADES.map(({ nome, Icone }) => (
        <div className="skill" key={nome}>
          <Icone />
          {nome}
        </div>
      ))}
    </div>
  );
}

function ArteSupernova() {
  return (
    <svg viewBox="0 0 240 160" role="img" aria-label="Ilustração de uma estrela em explosão com órbitas, representando o Sebrae Supernova">
      <defs>
        <radialGradient id="brilho" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fce94f" stopOpacity=".55" />
          <stop offset="1" stopColor="#fce94f" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="120" cy="70" r="62" fill="url(#brilho)" />
      <g fill="none" stroke="#729fcf" strokeWidth="1" strokeDasharray="3 5">
        <circle cx="120" cy="70" r="40" />
        <circle cx="120" cy="70" r="58" />
        <ellipse cx="120" cy="70" rx="84" ry="26" transform="rotate(-18 120 70)" />
      </g>
      <polygon
        points="120,40 127.6,59.5 148.5,60.7 132.4,74 137.6,94.3 120,83 102.4,94.3 107.6,74 91.5,60.7 112.4,59.5"
        fill="#fce94f" stroke="#fcaf3e" strokeWidth="2" strokeLinejoin="round"
      />
      <g fill="#8ae234"><circle cx="178" cy="70" r="5" /><circle cx="64" cy="48" r="4" /><circle cx="150" cy="118" r="3.5" /></g>
      <g stroke="#ad7fa8" strokeWidth="2" strokeLinecap="round">
        <path d="M30 30h10M35 25v10" /><path d="M200 28h8M204 24v8" /><path d="M205 112h10M210 107v10" />
      </g>
      <text x="120" y="148" textAnchor="middle" fill="#8ae234" fontFamily="monospace" fontSize="13">{"{ ideia -> negócio }"}</text>
    </svg>
  );
}

function ArteCentral() {
  return (
    <svg viewBox="0 0 240 160" role="img" aria-label="Ilustração de um headset e balões de conversa, representando a Central de Atendimento Ceuma">
      <path d="M82 88a38 38 0 0 1 76 0" fill="none" stroke="#729fcf" strokeWidth="6" strokeLinecap="round" />
      <rect x="72" y="84" width="16" height="32" rx="6" fill="#729fcf" />
      <rect x="152" y="84" width="16" height="32" rx="6" fill="#729fcf" />
      <path d="M160 114q0 16-26 16" fill="none" stroke="#8ae234" strokeWidth="4" strokeLinecap="round" />
      <circle cx="131" cy="130" r="5" fill="#8ae234" />
      <g>
        <rect x="14" y="14" width="68" height="34" rx="8" fill="#46163a" stroke="#8ae234" strokeWidth="2" />
        <path d="M30 48l-4 10 14-10z" fill="#46163a" stroke="#8ae234" strokeWidth="2" strokeLinejoin="round" />
        <g fill="#8ae234"><circle cx="34" cy="31" r="3.5" /><circle cx="48" cy="31" r="3.5" /><circle cx="62" cy="31" r="3.5" /></g>
      </g>
      <g>
        <rect x="160" y="18" width="68" height="34" rx="8" fill="#46163a" stroke="#fcaf3e" strokeWidth="2" />
        <path d="M212 52l4 10-14-10z" fill="#46163a" stroke="#fcaf3e" strokeWidth="2" strokeLinejoin="round" />
        <path d="M180 36l8 8 18-18" fill="none" stroke="#fcaf3e" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <text x="120" y="152" textAnchor="middle" fill="#8ae234" fontFamily="monospace" fontSize="13">$ ./atender --online</text>
    </svg>
  );
}

function Galeria() {
  return (
    <div className="galeria">
      <figure>
        <ArteSupernova />
        <figcaption>Projeto Sebrae Supernova</figcaption>
      </figure>
      <figure>
        <ArteCentral />
        <figcaption>Central de Atendimento Ceuma</figcaption>
      </figure>
    </div>
  );
}

function Prompt() {
  return (
    <span>
      <span className="user">juvencio@portfolio</span>:<span className="path">~</span>$
    </span>
  );
}

export default function Portfolio() {
  const [historico, setHistorico] = useState(["sobre"]);
  const [entrada, setEntrada] = useState("");
  const fim = useRef(null);
  const mudou = useRef(false);

  useEffect(() => {
    if (mudou.current) fim.current?.scrollIntoView({ block: "nearest" });
  }, [historico]);

  function executar(texto) {
    const cmd = texto.trim().toLowerCase();
    if (!cmd) return;
    mudou.current = true;
    setHistorico((h) => (cmd === "limpar" ? [] : [...h, cmd]));
    setEntrada("");
  }

  function saida(cmd) {
    if (SECOES[cmd]) return SECOES[cmd].linhas.join("\n");
    if (cmd === "ajuda") return "Comandos: " + COMANDOS.join(", ");
    return `${cmd}: comando não encontrado. Digite "ajuda".`;
  }

  return (
    <main className="term">
      <style>{css}</style>
      <div className="janela">
        <div className="barra">juvencio@portfolio: ~</div>
        <div className="corpo">
          <div><Prompt /> whoami</div>
          <header className="topo">
            {FOTO_URL ? (
              <img className="foto" src={FOTO_URL} alt={`Foto de ${NOME}`} />
            ) : (
              <div className="foto">[ sua foto ]</div>
            )}
            <div>
              <h1 className="nome">{NOME}</h1>
              <div className="path">{CARGO}</div>
            </div>
          </header>

          <nav className="menu">
            {COMANDOS.map((c) => (
              <button key={c} onClick={() => executar(c)}>{c}</button>
            ))}
          </nav>

          <div aria-live="polite">
            {historico.map((cmd, i) => (
              <div key={i}>
                <div><Prompt /> {SECOES[cmd]?.arquivo ?? cmd}</div>
                {cmd === "habilidades" ? (
                  <Habilidades />
                ) : (
                  <div className="saida">{saida(cmd)}</div>
                )}
                {cmd === "projetos" && <Galeria />}
              </div>
            ))}
          </div>

          <label className="linha" ref={fim}>
            <Prompt />
            <input
              value={entrada}
              onChange={(e) => setEntrada(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && executar(entrada)}
              aria-label="Digite um comando"
              placeholder="digite ajuda"
              autoCapitalize="none"
              spellCheck={false}
            />
          </label>
        </div>
      </div>
    </main>
  );
}

// Foto embutida (JPEG em base64). Para trocar, substitua este valor ou use um caminho como "/foto.jpg".
const FOTO_URL = "data:image/jpeg;base64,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";
