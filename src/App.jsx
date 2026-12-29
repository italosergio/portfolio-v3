import { useEffect, useRef, useState } from 'react';
import { contato, produtoPrincipal, projetos } from './data/projetos.js';
import { detalhesProjetos } from './data/detalhes-projetos.js';
import { categoriasSistemasIA, servicosPrincipais } from './data/servicos.js';
import { auditorias } from './data/erros.js';

// Total de projetos publicados (Ítalo, 27/12/2026): o número exibido no
// botão de projetos, na seção da home e na página dedicada é sempre o
// total, calculado dos dados para acompanhar os próximos sites.
const totalProjetos = projetos.length;

const filtros = [
  ['todos', 'Todos'],
  ['cliente', 'Empresas reais'],
  ['conceito', 'Conceitos'],
];

// Grade de projetos da home (Ítalo, 21/12/2026): web/desktop mostra 6 de
// início e expande de 6 em 6; mobile (até 900px, quando a grade cai para
// 2 colunas) mostra 4 e expande de 4 em 4.
function usePassoProjetos() {
  const [passo, setPasso] = useState(
    () => (window.matchMedia('(max-width: 900px)').matches ? 4 : 6),
  );
  useEffect(() => {
    const consulta = window.matchMedia('(max-width: 900px)');
    const aoMudar = (evento) => setPasso(evento.matches ? 4 : 6);
    consulta.addEventListener('change', aoMudar);
    return () => consulta.removeEventListener('change', aoMudar);
  }, []);
  return passo;
}

function WhatsIcon() {
  return (
    <svg viewBox="0 0 32 32" width="30" height="30" fill="currentColor" aria-hidden="true">
      <path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.4.7 4.7 2 6.7L4.6 27l5.6-1.4c1.7 1 3.7 1.5 5.8 1.5 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm0 21.7c-1.9 0-3.7-.5-5.3-1.5l-.4-.2-3.9 1 1-3.8-.3-.4c-1.1-1.7-1.7-3.7-1.7-5.8C5.4 9.4 10.2 4.7 16 4.7S26.6 9.4 26.6 15 21.8 24.7 16 24.7zm5.8-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.2 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.9-.8 2.1-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z" />
    </svg>
  );
}


// Modal de detalhes do projeto (Ítalo, 29/12/2026): o card fica limpo, sem
// botões; ao clicar, abre um modal com fundo fosco, imagem de capa e o
// texto completo do projeto (ideia, construção, tipografia e intuito).
// Só dentro do modal o visitante escolhe visitar o site no ar ou o código.
function detalhesDoProjeto(p) {
  return detalhesProjetos[p.nome] || {
    resumo: p.descricao,
    construcao:
      'Página de apresentação completa, com abertura de impacto, seções organizadas na ordem em que o visitante decide e chamada de contato pelo WhatsApp sempre a um toque de distância — pensada primeiro para o celular, onde a maioria das reservas acontece.',
    tipografia:
      'Títulos com presença e texto de apoio limpo e legível sobre as fotos, numa identidade visual própria para este projeto, sem cara de modelo pronto.',
    intuito: p.categoria === 'cliente'
      ? 'Dar a esta empresa real de Barreirinhas um endereço próprio para compartilhar, onde a oferta se apresenta com a cara da marca e o contato acontece direto pelo WhatsApp.'
      : 'Modelo fictício que demonstra, na prática, uma linguagem visual nova para o turismo dos Lençóis — repertório vivo do que pode ser construído para uma empresa real.',
  };
}

function CardProjeto({ p, aoAbrir }) {
  return (
    <article className="card card-link">
      <button
        type="button"
        className="card-overlay"
        onClick={aoAbrir}
        aria-haspopup="dialog"
        aria-label={`Conhecer o projeto ${p.nome}`}
      />
      <img className={p.logo ? "card-logo" : ""} src={p.imagem} alt={p.logo ? `Logo ${p.nome}` : p.nome} loading="lazy" />
      <div className="corpo">
        <span className={`chip ${p.categoria}`}>{p.rotulo}</span>
        <h3>{p.nome}</h3>
        <p>{p.descricao}</p>
        <div className="tags">
          {p.tags.map((t) => <span key={t} className="chip suave">{t}</span>)}
        </div>
        {p.lancamento && <span className="lancamento">Lançado em {p.lancamento}</span>}
      </div>
    </article>
  );
}

function ModalProjeto({ p, aoFechar }) {
  const detalhes = detalhesDoProjeto(p);
  const painelRef = useRef(null);
  const fecharRef = useRef(null);

  useEffect(() => {
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    fecharRef.current?.focus();

    const aoTeclar = (evento) => {
      if (evento.key === 'Escape') {
        evento.preventDefault();
        aoFechar();
        return;
      }
      if (evento.key !== 'Tab' || !painelRef.current) return;
      const focaveis = painelRef.current.querySelectorAll(
        'a[href], button:not([disabled])',
      );
      if (focaveis.length === 0) return;
      const primeiro = focaveis[0];
      const ultimo = focaveis[focaveis.length - 1];
      if (evento.shiftKey && document.activeElement === primeiro) {
        evento.preventDefault();
        ultimo.focus();
      } else if (!evento.shiftKey && document.activeElement === ultimo) {
        evento.preventDefault();
        primeiro.focus();
      }
    };

    document.addEventListener('keydown', aoTeclar);
    return () => {
      document.body.style.overflow = overflowAnterior;
      document.removeEventListener('keydown', aoTeclar);
    };
  }, [aoFechar]);

  return (
    <div
      className="modal-fundo"
      onMouseDown={(evento) => {
        if (evento.target === evento.currentTarget) aoFechar();
      }}
    >
      <div
        className="modal-projeto"
        role="dialog"
        aria-modal="true"
        aria-label={`Detalhes do projeto ${p.nome}`}
        ref={painelRef}
      >
        <div className="modal-capa">
          <img src={p.imagem} alt={`Capa do projeto ${p.nome}`} />
          <button
            type="button"
            className="modal-fechar"
            onClick={aoFechar}
            aria-label={`Fechar detalhes de ${p.nome}`}
            ref={fecharRef}
          >
            ×
          </button>
        </div>

        <div className="modal-corpo">
          <div className="modal-meta">
            <span className={`chip ${p.categoria}`}>{p.rotulo}</span>
            {p.tags.map((t) => <span key={t} className="chip suave">{t}</span>)}
            {p.lancamento && <span className="lancamento">Lançado em {p.lancamento}</span>}
          </div>
          <h3>{p.nome}</h3>
          <p className="modal-resumo">{detalhes.resumo}</p>

          <div className="modal-secoes">
            <section className="modal-secao">
              <h4>Construção</h4>
              <p>{detalhes.construcao}</p>
            </section>
            <section className="modal-secao">
              <h4>Tipografia</h4>
              <p>{detalhes.tipografia}</p>
            </section>
            <section className="modal-secao">
              <h4>Intuito</h4>
              <p>{detalhes.intuito}</p>
            </section>
          </div>
        </div>

        <div className="modal-acoes">
          <a className="btn btn-ciano btn-big" href={p.url} target="_blank" rel="noreferrer">
            Visitar site no ar →
          </a>
          {p.github ? (
            <a className="btn btn-ghost btn-big modal-codigo" href={p.github} target="_blank" rel="noreferrer">
              <img src="/icons/github.svg" alt="" />
              Visitar código do projeto
            </a>
          ) : (
            <span className="modal-sem-codigo">Código privado neste estudo</span>
          )}
        </div>
      </div>
    </div>
  );
}

// Grade de cards com o modal compartilhado: usada na home e na página de
// projetos, para o clique no card se comportar igual nos dois lugares.
function GradeProjetos({ lista }) {
  const [selecionado, setSelecionado] = useState(null);
  const ultimoFocoRef = useRef(null);

  const abrir = (p) => (evento) => {
    ultimoFocoRef.current = evento.currentTarget;
    setSelecionado(p);
  };
  const fechar = () => {
    setSelecionado(null);
    requestAnimationFrame(() => ultimoFocoRef.current?.focus());
  };

  return (
    <>
      <div className="cards">
        {lista.map((p) => <CardProjeto key={p.nome} p={p} aoAbrir={abrir(p)} />)}
      </div>
      {selecionado && <ModalProjeto p={selecionado} aoFechar={fechar} />}
    </>
  );
}

// Busca da página de projetos (Ítalo, 26/12/2026): pesquisar por categoria
// (segmento do negócio), por nome ou por data de lançamento, sempre com o
// número de projetos que estão aparecendo na tela.
// A categoria é a primeira tag do projeto (ex.: 'Agência', 'Restaurante');
// projeto novo entra na busca automaticamente ao ser adicionado à lista.
function categoriaDoProjeto(p) {
  return p.segmento || p.tags?.[0] || 'Outros';
}

function normalizar(texto) {
  return String(texto || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

const meses = [
  'janeiro', 'fevereiro', 'marco', 'abril', 'maio', 'junho',
  'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
];

// Formas de escrever a data que a busca aceita: 22/12/2026, 22/12, 12/2026,
// 2026-12-22, 22-12-2026, dezembro, dez/2026, dezembro de 2026.
function formasDaData(lancamento) {
  const [dia, mes, ano] = String(lancamento || '').split('/');
  if (!dia || !mes || !ano) return [String(lancamento || '')];
  const nomeMes = meses[Number(mes) - 1] || '';
  const abrevMes = nomeMes.slice(0, 3);
  return [
    `${dia}/${mes}/${ano}`,
    `${dia}/${mes}`,
    `${mes}/${ano}`,
    `${ano}-${mes}-${dia}`,
    `${dia}-${mes}-${ano}`,
    `${dia}.${mes}.${ano}`,
    nomeMes,
    abrevMes,
    `${nomeMes}/${ano}`,
    `${abrevMes}/${ano}`,
    `${nomeMes} de ${ano}`,
    `${abrevMes} de ${ano}`,
    `${dia} de ${nomeMes}`,
    `${dia} de ${nomeMes} de ${ano}`,
  ];
}

function correspondeBusca(p, busca) {
  const termo = normalizar(busca);
  if (!termo) return true;
  const texto = normalizar([
    p.nome,
    categoriaDoProjeto(p),
    p.rotulo,
    ...(p.tags || []),
    ...formasDaData(p.lancamento),
  ].join(' '));
  // Cada palavra digitada precisa aparecer (ex.: "bendita 22/12").
  return termo.split(/\s+/).every((palavra) => texto.includes(palavra));
}

function PaginaProjetos() {
  const [filtro, setFiltro] = useState('todos');
  const [categoria, setCategoria] = useState('todas');
  const [busca, setBusca] = useState('');

  const categorias = [...new Set(projetos.map(categoriaDoProjeto))]
    .sort((a, b) => a.localeCompare(b, 'pt-BR'))
    .map((nome) => ({
      nome,
      total: projetos.filter((p) => categoriaDoProjeto(p) === nome).length,
    }));

  const visiveis = projetos.filter((p) => (
    (filtro === 'todos' || p.categoria === filtro)
    && (categoria === 'todas' || categoriaDoProjeto(p) === categoria)
    && correspondeBusca(p, busca)
  ));

  const temFiltroAtivo = filtro !== 'todos' || categoria !== 'todas' || busca.trim() !== '';
  const limpar = () => { setFiltro('todos'); setCategoria('todas'); setBusca(''); };

  return (
    <main className="pagina-projetos">
      <section className="projetos">
        <div className="wrap">
          <a className="voltar" href="#topo">← Voltar para a página inicial</a>
          <p className="eyebrow">Portfólio completo</p>
          <h2>Todos os projetos ({totalProjetos})</h2>
          <p className="lead">
            {totalProjetos} projetos publicados — empresas reais de prospecção e conceitos fictícios de turismo,
            atualizados todos os dias. Pesquise por categoria, nome ou data de lançamento e clique num
            projeto para conhecer a ideia, a construção e o intuito antes de visitar o site.
          </p>

          <div className="busca-projetos">
            <label className="campo-busca">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.8-3.8" />
              </svg>
              <input
                type="search"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder="Buscar por nome ou data — ex.: Bendita ou 22/12/2026"
                aria-label="Buscar projetos por nome ou data de lançamento"
              />
              {busca && (
                <button type="button" className="limpar-busca" onClick={() => setBusca('')} aria-label="Limpar busca">
                  ×
                </button>
              )}
            </label>
            <p className="contagem-projetos" aria-live="polite">
              Mostrando <strong>{visiveis.length}</strong> de {totalProjetos}{' '}
              {totalProjetos === 1 ? 'projeto' : 'projetos'}
            </p>
          </div>

          <div className="grupo-filtros">
            <span className="filtros-rotulo">Categoria</span>
            <div className="filtros filtros-pagina" role="group" aria-label="Filtrar projetos por categoria">
              <button
                type="button"
                className={categoria === 'todas' ? 'filtro ativo' : 'filtro'}
                aria-pressed={categoria === 'todas'}
                onClick={() => setCategoria('todas')}
              >
                Todas ({totalProjetos})
              </button>
              {categorias.map(({ nome, total }) => (
                <button
                  key={nome}
                  type="button"
                  className={categoria === nome ? 'filtro ativo' : 'filtro'}
                  aria-pressed={categoria === nome}
                  onClick={() => setCategoria(categoria === nome ? 'todas' : nome)}
                >
                  {nome} ({total})
                </button>
              ))}
            </div>
          </div>

          <div className="grupo-filtros">
            <span className="filtros-rotulo">Tipo</span>
            <div className="filtros filtros-pagina" role="group" aria-label="Filtrar projetos por tipo">
              {filtros.map(([id, rotulo]) => {
                const total = id === 'todos'
                  ? totalProjetos
                  : projetos.filter((p) => p.categoria === id).length;
                return (
                  <button
                    key={id}
                    type="button"
                    className={filtro === id ? 'filtro ativo' : 'filtro'}
                    aria-pressed={filtro === id}
                    onClick={() => setFiltro(id)}
                  >
                    {rotulo} ({total})
                  </button>
                );
              })}
              {temFiltroAtivo && (
                <button type="button" className="filtro limpar-filtros" onClick={limpar}>
                  Limpar busca e filtros
                </button>
              )}
            </div>
          </div>

          {visiveis.length > 0 ? (
            <GradeProjetos lista={visiveis} />
          ) : (
            <div className="sem-resultados">
              <h3>Nenhum projeto encontrado</h3>
              <p>
                Nenhum projeto combina com essa busca
                {categoria !== 'todas' ? ` na categoria ${categoria}` : ''}.
                Tente outro nome, outra data ou limpe os filtros.
              </p>
              <button type="button" className="btn btn-ciano" onClick={limpar}>
                Limpar busca e filtros
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

function paginaDoHash() {
  if (window.location.hash === '#/projetos') return 'projetos';
  if (window.location.hash === '#/servicos') return 'servicos';
  if (window.location.hash === '#/erros') return 'erros';
  return 'home';
}

// Registro de erros encontrados e corrigidos (pedido de Ítalo, 26/12/2026).
function PaginaErros() {
  return (
    <main className="pagina-erros">
      <section className="secao">
        <div className="wrap">
          <a className="voltar" href="#topo">← Voltar para a página inicial</a>
          <p className="eyebrow">Transparência</p>
          <h2>Erros encontrados <span>e corrigidos</span></h2>
          <p className="lead">
            Este portfólio é auditado como qualquer site que eu entrego: os erros encontrados ficam
            registrados aqui, com a correção feita em cada um.
          </p>
          {auditorias.map((auditoria) => (
            <div className="auditoria" key={auditoria.data}>
              <h3 className="servicos-grupo-titulo">{auditoria.titulo} · {auditoria.data}</h3>
              <p className="lead">{auditoria.resumo}</p>
              <div className="erros-lista">
                {auditoria.erros.map((erro, i) => (
                  <article className="erro-card" key={erro.titulo}>
                    <div className="erro-cabecalho">
                      <span className="erro-num">{String(i + 1).padStart(2, '0')}</span>
                      <div>
                        <h4>{erro.titulo}</h4>
                        <span className="erro-onde">{erro.onde}</span>
                      </div>
                      <span className="erro-status">{erro.status}</span>
                    </div>
                    <p>{erro.descricao}</p>
                    <p className="erro-correcao"><strong>Correção:</strong> {erro.correcao}</p>
                  </article>
                ))}
              </div>
            </div>
          ))}
          <div className="servicos-cta-final">
            <h3>Achou algum erro neste site?</h3>
            <p>Me avisa no WhatsApp que eu corrijo e registro aqui também.</p>
            <a className="btn btn-ciano btn-big" href={contato.whatsapp} target="_blank" rel="noreferrer">
              Avisar no WhatsApp {contato.whatsappNumero}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

// Busca por palavra-chave da página de serviços (Ítalo, 26/12/2026):
// filtra serviços principais e sistemas de IA por nome, descrição,
// categoria e linha "No turismo:", sem diferenciar maiúsculas nem
// acentos. Cada palavra digitada precisa aparecer no texto do serviço.
function correspondeBuscaServico(servico, categoria, busca) {
  const termo = normalizar(busca);
  if (!termo) return true;
  const texto = normalizar([
    servico.nome,
    servico.descricao,
    servico.turismo,
    categoria,
  ].join(' '));
  return termo.split(/\s+/).every((palavra) => texto.includes(palavra));
}

function PaginaServicos() {
  const [busca, setBusca] = useState('');
  const totalSistemas = categoriasSistemasIA.reduce((n, c) => n + c.sistemas.length, 0);
  const totalServicos = servicosPrincipais.length + totalSistemas;
  const buscando = busca.trim() !== '';

  const principaisVisiveis = servicosPrincipais
    .map((s, i) => ({ ...s, numero: i + 1 }))
    .filter((s) => correspondeBuscaServico(s, 'Serviços principais', busca));
  const categoriasVisiveis = categoriasSistemasIA
    .map((categoria) => ({
      ...categoria,
      sistemas: categoria.sistemas.filter((sistema) => (
        correspondeBuscaServico(sistema, categoria.titulo, busca)
      )),
    }))
    .filter((categoria) => categoria.sistemas.length > 0);
  const totalEncontrados = principaisVisiveis.length
    + categoriasVisiveis.reduce((n, c) => n + c.sistemas.length, 0);

  return (
    <main className="pagina-servicos">
      <section className="secao servicos-pagina">
        <div className="wrap">
          <a className="voltar" href="#topo">← Voltar para a página inicial</a>
          <p className="eyebrow">Serviços</p>
          <h2>Tudo que eu faço para o seu negócio <span>vender melhor</span></h2>
          <p className="lead">
            Sites, presença digital e {totalSistemas} sistemas de inteligência artificial para agências, pousadas,
            restaurantes e passeios — principalmente no WhatsApp, onde o cliente do turismo já está.
            Sem preço de tabela: cada negócio é um caso, e o orçamento é conversado direto comigo.
          </p>
          <div className="hero-cta">
            <a className="btn btn-ciano btn-big" href={contato.whatsapp} target="_blank" rel="noreferrer">
              Pedir orçamento no WhatsApp {contato.whatsappNumero}
            </a>
            <a className="btn btn-ghost btn-big" href="#/projetos">Ver projetos publicados ({totalProjetos})</a>
          </div>

          <div className="busca-projetos busca-servicos">
            <label className="campo-busca">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.8-3.8" />
              </svg>
              <input
                type="search"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Escape') setBusca(''); }}
                placeholder="Buscar por palavra-chave — ex.: whatsapp, avaliação, site"
                aria-label="Buscar serviços por palavra-chave"
              />
              {busca && (
                <button type="button" className="limpar-busca" onClick={() => setBusca('')} aria-label="Limpar busca">
                  ×
                </button>
              )}
            </label>
            <p className="contagem-projetos" aria-live="polite">
              <strong>{totalEncontrados}</strong>{' '}
              {totalEncontrados === 1 ? 'serviço encontrado' : 'serviços encontrados'}
              {buscando ? ` de ${totalServicos}` : ''}
            </p>
          </div>

          {totalEncontrados === 0 ? (
            <div className="sem-resultados">
              <h3>Nenhum serviço encontrado para “{busca.trim()}”</h3>
              <p>
                Tente outra palavra — por exemplo “whatsapp”, “avaliação” ou “site”.
                Se preferir, me conta o que você precisa que eu indico o serviço certo.
              </p>
              <div className="sem-resultados-acoes">
                <button type="button" className="btn btn-ghost" onClick={() => setBusca('')}>
                  Limpar busca
                </button>
                <a className="btn btn-ciano" href={contato.whatsapp} target="_blank" rel="noreferrer">
                  Chamar no WhatsApp {contato.whatsappNumero}
                </a>
              </div>
            </div>
          ) : (
            <>
          {principaisVisiveis.length > 0 && (
            <>
              <h3 className="servicos-grupo-titulo">Serviços principais</h3>
              <div className="grade-4">
                {principaisVisiveis.map((s) => (
                  <article className="mini-card" key={s.nome}>
                    <span className="servico-num">{String(s.numero).padStart(2, '0')}</span>
                    <h3>{s.nome}</h3>
                    <p>{s.descricao}</p>
                  </article>
                ))}
              </div>
            </>
          )}

          {categoriasVisiveis.length > 0 && (
            <>
              <h3 className="servicos-grupo-titulo">Sistemas de IA para o seu negócio</h3>
              <p className="lead">
                São {totalSistemas} sistemas que eu monto sob medida para a sua operação. Escolha pelo problema que
                você quer resolver — ou me chama no WhatsApp que eu indico o caminho.
              </p>
            </>
          )}
          {categoriasVisiveis.map((categoria) => (
            <div className="categoria-ia" key={categoria.id}>
              <h4>{categoria.titulo}</h4>
              <p className="categoria-ia-desc">{categoria.descricao}</p>
              <div className="grade-3">
                {categoria.sistemas.map((sistema) => (
                  <article className="mini-card sistema-card" key={sistema.nome}>
                    <h3>{sistema.nome}</h3>
                    <p>{sistema.descricao}</p>
                    <p className="sistema-turismo"><strong>No turismo:</strong> {sistema.turismo}</p>
                    <a
                      className="visitar"
                      href={`${contato.whatsapp}?text=${encodeURIComponent(`Olá, Ítalo! Quero saber mais sobre o sistema: ${sistema.nome}`)}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Quero esse sistema →
                    </a>
                  </article>
                ))}
              </div>
            </div>
          ))}
            </>
          )}

          <div className="servicos-cta-final">
            <h3>Não sabe por onde começar?</h3>
            <p>Me conta como seu negócio vende hoje e eu te mostro o que faz sentido primeiro — sem compromisso.</p>
            <a className="btn btn-ciano btn-big" href={contato.whatsapp} target="_blank" rel="noreferrer">
              Falar comigo no WhatsApp {contato.whatsappNumero}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

const linksMenu = [
  ['#eloturi', 'EloTuri'],
  ['#/servicos', 'Serviços'],
  ['#/projetos', 'Projetos'],
  ['#processo', 'Processo'],
  ['#sobre', 'Sobre'],
  ['#faq', 'FAQ'],
];

const titulosPagina = {
  home: 'Ítalo Sérgio · IS DEV — Tecnologia para Turismo',
  projetos: 'Projetos · Ítalo Sérgio · IS DEV',
  servicos: 'Serviços · Ítalo Sérgio · IS DEV',
  erros: 'Erros encontrados e corrigidos · Ítalo Sérgio · IS DEV',
};

export default function App() {
  const [filtro, setFiltro] = useState('todos');
  const passo = usePassoProjetos();
  const [paginas, setPaginas] = useState(1);
  const [pagina, setPagina] = useState(paginaDoHash);
  const [menuAberto, setMenuAberto] = useState(false);
  useEffect(() => {
    document.title = titulosPagina[pagina] || titulosPagina.home;
  }, [pagina]);
  useEffect(() => {
    // Ancora de secao da home (#processo, #sobre...): funciona tambem a
    // partir das paginas internas, voltando para a home e rolando ate ela.
    const rolarParaAncora = () => {
      const hash = window.location.hash;
      if (!hash || hash === '#topo') { window.scrollTo(0, 0); return; }
      if (hash.startsWith('#/')) { window.scrollTo(0, 0); return; }
      const alvo = document.querySelector(hash);
      if (alvo) alvo.scrollIntoView({ behavior: 'smooth' });
    };
    const aoMudarHash = () => {
      setPagina(paginaDoHash());
      setMenuAberto(false);
      // Espera a home renderizar antes de procurar a secao.
      requestAnimationFrame(() => setTimeout(rolarParaAncora, 30));
    };
    window.addEventListener('hashchange', aoMudarHash);
    if (window.location.hash && !window.location.hash.startsWith('#/')) {
      requestAnimationFrame(() => setTimeout(rolarParaAncora, 30));
    }
    return () => window.removeEventListener('hashchange', aoMudarHash);
  }, []);
  const filtrados = projetos.filter((p) => filtro === 'todos' || p.categoria === filtro);
  // Quantidade derivada de passo × páginas: redimensionar a janela troca o
  // passo (6 web / 4 mobile) sem quebrar a contagem.
  const quantidade = passo * paginas;
  const visiveis = filtrados.slice(0, quantidade);
  const temMais = filtrados.length > quantidade;

  return (
    <>
      <header className="header">
        <a className="brand" href="#topo" aria-label="Ítalo Sérgio — início">
          <img className="brand-logo" src="/images/logo-is-dev-simbolo.webp" alt="Logo IS DEV de Ítalo Sérgio" />
          <span className="brand-text">
            Ítalo Sérgio
            <small>Programador · tecnologia para turismo</small>
          </span>
        </a>
        <nav className="nav">
          {linksMenu.map(([href, rotulo]) => <a key={href} href={href}>{rotulo}</a>)}
          <a className="btn btn-ciano btn-header" href={contato.whatsapp} target="_blank" rel="noreferrer">
            Falar no WhatsApp
          </a>
        </nav>
        <button
          type="button"
          className="menu-botao"
          aria-expanded={menuAberto}
          aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setMenuAberto((aberto) => !aberto)}
        >
          <span /><span /><span />
        </button>
        {menuAberto && (
          <nav className="menu-mobile" aria-label="Menu">
            {linksMenu.map(([href, rotulo]) => (
              <a key={href} href={href} onClick={() => setMenuAberto(false)}>{rotulo}</a>
            ))}
            <a href="#/erros" onClick={() => setMenuAberto(false)}>Erros corrigidos</a>
            <a className="btn btn-ciano" href={contato.whatsapp} target="_blank" rel="noreferrer">
              Falar no WhatsApp
            </a>
          </nav>
        )}
      </header>

      {pagina === 'projetos' ? <PaginaProjetos /> : pagina === 'servicos' ? <PaginaServicos /> : pagina === 'erros' ? <PaginaErros /> : (
      <main id="topo">
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <p className="eyebrow">Ítalo Sérgio · Barreirinhas · Lençóis Maranhenses</p>
              <h1 className="hero-titulo">
                Programador de<br />
                <span className="ciano">tecnologia para</span><br />
                <span className="dourado">o turismo</span>
              </h1>
              <p className="lead">
                Sou Ítalo Sérgio, programador. Desenvolvo plataformas e sites para agências, hospedagens, restaurantes e
                passeios — do produto principal, o EloTuri, a sites que vendem pelo WhatsApp.
              </p>
              <div className="hero-cta">
                <a className="btn btn-ciano btn-big" href="#eloturi">Conhecer o EloTuri</a>
                <a className="btn btn-ghost btn-big" href="#projetos">Ver projetos ({totalProjetos})</a>
              </div>
            </div>
            <figure className="foto-hero">
              <img src="/images/italo-sergio.webp" alt="Ítalo Sérgio, programador, em sua estação de trabalho" />
              <figcaption>
                <strong>Ítalo Sérgio</strong>
                <span>Programador · Barreirinhas, MA</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="produto" id="eloturi">
          <div className="wrap produto-grid">
            <div className="produto-visual">
              <div className="produto-logo">
                <img src={produtoPrincipal.imagem} alt="Logo do EloTuri" />
              </div>
              <div className="produto-numeros">
                <div><strong>21</strong><span>hospedagens na rede</span></div>
                <div><strong>Tempo real</strong><span>disponibilidade atualizada</span></div>
                <div><strong>Direto</strong><span>contato pelo WhatsApp</span></div>
              </div>
            </div>
            <div>
              <p className="eyebrow">Produto principal</p>
              <h2>{produtoPrincipal.nome}</h2>
              <p className="slogan">“{produtoPrincipal.slogan}”</p>
              <p className="lead">{produtoPrincipal.descricao}</p>
              <ul className="produto-lista">
                <li><strong>Para agências:</strong> encontre hospedagem com vaga cruzando data, preço, localização e características — sem ligar de pousada em pousada.</li>
                <li><strong>Para hospedagens:</strong> atualize sua disponibilidade uma vez e seja encontrada pelas agências da região, na alta e na baixa temporada.</li>
                <li><strong>Sem intermediário:</strong> a negociação acontece direto entre agência e hospedagem, pelo WhatsApp.</li>
              </ul>
              <div className="tags">
                {produtoPrincipal.tags.map((t) => <span key={t} className="chip">{t}</span>)}
              </div>
              <a className="btn btn-dourado btn-big" href={produtoPrincipal.url} target="_blank" rel="noreferrer">
                Acessar o EloTuri →
              </a>
            </div>
          </div>
        </section>


        <section className="secao servicos" id="servicos">
          <div className="wrap">
            <p className="eyebrow">O que eu faço</p>
            <h2>Serviços para o turismo<br /><span>vender melhor</span></h2>
            <p className="lead">Tecnologia pensada para quem vive do turismo nos Lençóis — sem complicar a operação de quem atende.</p>
            <div className="grade-4">
              {servicosPrincipais.map((s, i) => (
                <article className="mini-card" key={s.nome}>
                  <span className="servico-num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{s.nome}</h3>
                  <p>{s.descricao}</p>
                </article>
              ))}
            </div>
            <div className="ver-todos">
              <a className="btn btn-ciano btn-big" href="#/servicos">Ver todos os serviços e sistemas de IA →</a>
            </div>
          </div>
        </section>

        <section className="projetos" id="projetos">
          <div className="wrap">
            <p className="eyebrow">Portfólio</p>
            <h2>Projetos publicados</h2>
            <p className="lead">
              {totalProjetos} projetos publicados — sites de empresas reais em prospecção e conceitos fictícios,
              com novos projetos entrando aqui todos os dias. Clique num projeto para conhecer a ideia,
              a construção e o intuito antes de visitar o site.
            </p>
            <div className="filtros" role="tablist" aria-label="Filtrar projetos">
              {filtros.map(([id, rotulo]) => (
                <button
                  key={id}
                  className={filtro === id ? 'filtro ativo' : 'filtro'}
                  onClick={() => { setFiltro(id); setPaginas(1); }}
                >
                  {rotulo}
                </button>
              ))}
            </div>
            <GradeProjetos lista={visiveis} />
            <div className="ver-todos">
              {temMais && (
                <button
                  type="button"
                  className="btn btn-ghost btn-big"
                  onClick={() => setPaginas((p) => p + 1)}
                >
                  Ver mais projetos ↓
                </button>
              )}
              <a className="btn btn-ciano btn-big" href="#/projetos">Ver todos os projetos ({totalProjetos}) →</a>
            </div>
          </div>
        </section>


        <section className="secao alt" id="processo">
          <div className="wrap">
            <p className="eyebrow">Como eu trabalho</p>
            <h2>Do entendimento à evolução diária</h2>
            <ol className="passos">
              <li><span>1</span><div><strong>Entender o negócio</strong><p>Como você vende hoje, quem é seu cliente e onde a operação trava.</p></div></li>
              <li><span>2</span><div><strong>Protótipo</strong><p>Você vê o site funcionando antes de qualquer publicação, com sua logo e suas fotos.</p></div></li>
              <li><span>3</span><div><strong>Aprovação</strong><p>Ajustes de texto, fotos e seções até ficar do seu jeito. Nada vai ao ar sem seu ok.</p></div></li>
              <li><span>4</span><div><strong>Publicação</strong><p>Site no ar com link profissional, pronto para bio do Instagram e compartilhamento.</p></div></li>
              <li><span>5</span><div><strong>Evolução diária</strong><p>Melhorias contínuas: novos projetos, ajustes e conteúdo — como este portfólio, atualizado todos os dias.</p></div></li>
            </ol>
          </div>
        </section>

        <section className="secao" id="stack">
          <div className="wrap">
            <p className="eyebrow">Stack e ferramentas</p>
            <h2>O que uso nos projetos</h2>
            <p className="lead">Só o que os projetos publicados mostram na prática:</p>
            <div className="stack-grid">
              {[
                ['React','react','Interfaces rápidas e componentizadas'],
                ['Vite','vite','Build moderno e leve'],
                ['JavaScript','javascript','A linguagem dos projetos'],
                ['HTML5','html5','Estrutura semântica'],
                ['CSS','css','Layout responsivo e motion'],
                ['Git','git','Versionamento em commits lógicos'],
                ['GitHub','github','Código público e organizado'],
                ['Vercel','vercel','Deploy contínuo a cada aprovação'],
                ['WhatsApp','whatsapp','Canal direto de reserva'],
              ].map(([nome,icone,desc])=>(
                <div className="stack-card" key={nome}>
                  <img src={`/icons/${icone}.svg`} alt={`Ícone oficial ${nome}`} loading="lazy" />
                  <strong>{nome}</strong>
                  <span>{desc}</span>
                </div>
              ))}
            </div>
            <p className="lead stack-nota">Imagens em WebP e performance em todos os sites publicados.</p>
          </div>
        </section>

        <section className="sobre" id="sobre">
          <div className="wrap">
            <div className="sobre-grid">
              <figure className="foto-sobre">
                <img src="/images/italo-trabalhando.webp" alt="Ítalo Sérgio trabalhando com notebook e monitor com código" loading="lazy" />
                <figcaption>
                  <strong>Ítalo Sérgio</strong>
                  <span>Programador · IS DEV · Barreirinhas, MA</span>
                </figcaption>
              </figure>
              <div className="sobre-texto">
                <p className="eyebrow">Sobre mim</p>
                <h2>Quem programa também <span>vive o turismo daqui</span></h2>
                <p className="lead">
                  Sou Ítalo Sérgio, programador em Barreirinhas, porta de entrada dos Lençóis
                  Maranhenses. Trabalho com turismo e tecnologia ao mesmo tempo: construo o
                  EloTuri, a plataforma que conecta agências e hospedagens pelo mesmo elo, e crio
                  sites para pousadas, agências, restaurantes e passeios da região.
                </p>
                <p className="sobre-paragrafo">
                  Conhecer o setor por dentro muda o produto. Eu sei que a reserva fecha no
                  WhatsApp, que a disponibilidade de uma pousada muda toda hora e que o negócio
                  local não tem tempo para sistema complicado. Por isso faço tecnologia direta:
                  protótipo funcionando antes de qualquer publicação, contato sem fricção para
                  quem vende e para quem viaja, e evolução todos os dias — como mostram os
                  projetos publicados neste portfólio.
                </p>
                <div className="sobre-numeros">
                  <div><strong>{totalProjetos}</strong><span>projetos publicados</span></div>
                  <div><strong>21</strong><span>hospedagens no EloTuri</span></div>
                  <div><strong>Diário</strong><span>site novo e evolução</span></div>
                </div>
                <div className="sobre-cta">
                  <a className="btn btn-ciano btn-big" href={contato.whatsapp} target="_blank" rel="noreferrer">
                    Falar comigo no WhatsApp
                  </a>
                  <a className="btn btn-ghost btn-big" href="#/projetos">Ver projetos ({totalProjetos})</a>
                </div>
                <p className="sobre-redes">
                  <a href={contato.github} target="_blank" rel="noreferrer">GitHub @{contato.githubHandle}</a>
                  <span aria-hidden="true">·</span>
                  <a href={contato.linkedin} target="_blank" rel="noreferrer">LinkedIn {contato.linkedinHandle}</a>
                  <span aria-hidden="true">·</span>
                  <a href={contato.instagram} target="_blank" rel="noreferrer">Instagram {contato.instagramHandle}</a>
                </p>
              </div>
            </div>
            <div className="sobre-diferenciais">
              <article className="mini-card">
                <h3>Conheço o turismo daqui</h3>
                <p>Moro e trabalho em Barreirinhas e estou estudando para atuar também como guia. Não programo para o turismo de fora: programo de dentro dele.</p>
              </article>
              <article className="mini-card">
                <h3>Você vê antes de publicar</h3>
                <p>Todo site nasce como protótipo funcionando, com a logo e as fotos do negócio. Nada vai ao ar sem o seu ok.</p>
              </article>
              <article className="mini-card">
                <h3>Direto no WhatsApp</h3>
                <p>Botões e fluxos que levam o cliente direto à conversa, do jeito que agências e hospedagens já vendem hoje.</p>
              </article>
            </div>
          </div>
        </section>


        <section className="secao" id="trajetoria">
          <div className="wrap">
            <p className="eyebrow">Trajetória</p>
            <h2>Construindo em público, todos os dias</h2>
            <div className="timeline">
              <div className="tl-item"><span className="tl-quando">Produto</span><div><strong>EloTuri</strong><p>Plataforma que conecta agências e hospedagens dos Lençóis, com disponibilidade em tempo real e contato direto pelo WhatsApp.</p></div></div>
              <div className="tl-item"><span className="tl-quando">Dez/2026</span><div><strong>Sites de turismo todos os dias</strong><p>Rotina diária de sites fictícios — restaurante, passeios, agência e transfers — para evoluir técnica e repertório.</p></div></div>
              <div className="tl-item"><span className="tl-quando">Dez/2026</span><div><strong>Prospecção em Barreirinhas</strong><p>Sites personalizados para negócios locais sem site ou com site fraco, usando logo e fotos reais das empresas.</p></div></div>
              <div className="tl-item"><span className="tl-quando">Agora</span><div><strong>Portfólio V3</strong><p>Este portfólio, focado em tecnologia para turismo e atualizado a cada novo projeto publicado.</p></div></div>
            </div>
          </div>
        </section>

        <section className="secao alt" id="faq">
          <div className="wrap">
            <p className="eyebrow">Dúvidas frequentes</p>
            <h2>Quer um site para o seu negócio?</h2>
            <div className="faq">
              <details><summary>Quanto tempo leva para o site ficar pronto?</summary><p>Você recebe um protótipo funcionando para aprovar antes da publicação. O prazo final depende do tamanho do site e da velocidade das suas aprovações — combinamos tudo no WhatsApp antes de começar.</p></details>
              <details><summary>O que preciso enviar?</summary><p>Logo, fotos do negócio, informações dos serviços (passeios, quartos, cardápio) e o WhatsApp de reserva. Se ainda não tiver tudo, a gente monta com o que existe e evolui depois.</p></details>
              <details><summary>Preciso de domínio próprio?</summary><p>Não para começar: o site já nasce com link profissional para a bio e compartilhamento. Se quiser domínio próprio (seunegocio.com.br), configuro para você.</p></details>
              <details><summary>E depois de publicado, tem manutenção?</summary><p>Sim — ajustes de texto, fotos, preços e novas seções podem ser feitos continuamente. A ideia é o site evoluir junto com o negócio, não ficar parado.</p></details>
              <details><summary>Como funcionam as reservas pelo site?</summary><p>Os botões levam o cliente direto para o seu WhatsApp, já com a mensagem pronta. Você atende e fecha a reserva do jeito que já trabalha hoje.</p></details>
            </div>
          </div>
        </section>

        <section className="contato" id="contato">
          <div className="wrap contato-inner">
            <p className="eyebrow">Vamos construir?</p>
            <h2>Seu negócio merece um site<br />à altura dos <span>Lençóis</span>.</h2>
            <p className="lead">Chama no WhatsApp, conta como seu negócio vende hoje e eu te mostro um protótipo. Sem compromisso.</p>
            <div className="contato-botoes">
              <a className="btn-tech btn-tech-principal" href={contato.whatsapp} target="_blank" rel="noreferrer">
                <img src="/icons/whatsapp.svg" alt="" />
                <span><small>Chamar agora</small>WhatsApp {contato.whatsappNumero}</span>
                <i>→</i>
              </a>
              <a className="btn-tech" href={contato.instagram} target="_blank" rel="noreferrer">
                <span className="btn-tech-icone">@</span>
                <span><small>Instagram</small>{contato.instagramHandle}</span>
                <i>→</i>
              </a>
              <a className="btn-tech" href={contato.github} target="_blank" rel="noreferrer">
                <img src="/icons/github.svg" alt="" />
                <span><small>GitHub</small>{contato.githubHandle}</span>
                <i>→</i>
              </a>
            </div>
          </div>
        </section>
      </main>
      )}

      <footer className="footer">
        <div className="wrap footer-base">
          <p className="footer-brand"><img className="footer-logo" src="/images/logo-is-dev.webp" alt="Logo IS DEV" /> © Ítalo Sérgio · IS DEV — Barreirinhas, Maranhão</p>
          <p>Portfólio V3 · atualizado diariamente · <a className="footer-link" href="#/erros">Erros encontrados e corrigidos</a></p>
        </div>
      </footer>

      <a
        className="float-whats"
        href={contato.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label={`WhatsApp ${contato.whatsappNumero}`}
        title={`WhatsApp ${contato.whatsappNumero}`}
      >
        <WhatsIcon />
      </a>
    </>
  );
}
