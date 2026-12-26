// Registro público de erros encontrados e corrigidos no portfólio.
// Pedido de Ítalo em 26/12/2026: gerar a página de erros com os itens da
// auditoria e corrigir todos. Auditoria nova entra aqui como um novo bloco,
// com cada erro, onde estava, a correção feita e o status.
export const auditorias = [
  {
    data: '26/12/2026',
    titulo: 'Auditoria completa do site',
    resumo:
      'Home, página de projetos e página de serviços testadas no computador e no celular, com todos os links e imagens conferidos no ar. Os 20 sites dos projetos, o EloTuri, o WhatsApp, o Instagram e o GitHub abriram normalmente, sem imagem quebrada e sem erro de console. Os problemas abaixo foram encontrados e corrigidos no mesmo dia.',
    erros: [
      {
        titulo: 'Menu caía no topo da página inicial',
        onde: 'Páginas de projetos e de serviços',
        descricao:
          'Estando em Projetos ou Serviços, clicar em EloTuri, Processo, Sobre ou FAQ jogava o visitante no topo da página inicial, em vez de levar até a seção clicada.',
        correcao:
          'A navegação agora volta para a página inicial e rola até a seção certa, de qualquer página.',
        status: 'Corrigido',
      },
      {
        titulo: 'No celular não tinha menu',
        onde: 'Cabeçalho no mobile',
        descricao:
          'Em telas pequenas os links do menu sumiam e sobrava só o botão de WhatsApp, sem caminho pelo topo para Projetos e Serviços. O cabeçalho ainda ficava alto, com o subtítulo quebrando em três linhas.',
        correcao:
          'Menu hambúrguer no mobile com todos os links, cabeçalho mais baixo e subtítulo em uma linha só.',
        status: 'Corrigido',
      },
      {
        titulo: 'Link compartilhado sem imagem de prévia',
        onde: 'Compartilhamento e busca',
        descricao:
          'Faltava a imagem de prévia do link (Open Graph), então colar o endereço no WhatsApp ou no Instagram aparecia sem foto. O título da aba era o mesmo nas três páginas e os arquivos robots.txt e sitemap.xml retornavam erro 404.',
        correcao:
          'Imagem de compartilhamento IS DEV criada, título e descrição próprios para cada página, e robots.txt e sitemap.xml publicados.',
        status: 'Corrigido',
      },
      {
        titulo: 'Título da seção escondido atrás do menu fixo',
        onde: 'Âncoras da página inicial',
        descricao:
          'Ao clicar em Processo, Sobre ou FAQ, a rolagem parava com o título pequeno da seção parcialmente atrás do cabeçalho fixo.',
        correcao: 'Margem de rolagem nas seções, para parar sempre abaixo do cabeçalho.',
        status: 'Corrigido',
      },
      {
        titulo: 'Logo IS DEV com fundo embutido',
        onde: 'Cabeçalho, rodapé e ícone da aba',
        descricao:
          'A logo tinha o azul-marinho gravado na imagem, sem transparência, então aparecia uma caixinha ao redor dela no cabeçalho e no rodapé.',
        correcao:
          'Fundo removido das duas versões da logo, que agora são transparentes sobre o azul do site, inclusive no ícone da aba.',
        status: 'Corrigido',
      },
      {
        titulo: 'Texto "Clientes reais" incluía empresas ainda não clientes',
        onde: 'Filtro e selos dos projetos',
        descricao:
          'O filtro chamava de clientes reais empresas de prospecção que ainda não foram visitadas nem fecharam serviço, o que poderia gerar estranheza se uma delas abrisse o portfólio.',
        correcao:
          'Texto trocado para "Empresas reais" no filtro e "Prospecção · empresa real" nos selos, sem esconder que são sites-prévia de prospecção.',
        status: 'Corrigido',
      },
      {
        titulo: 'Primeiros projetos fora da ordem de data',
        onde: 'Grade de projetos',
        descricao:
          'Os quatro primeiros projetos estavam nas datas 20/12, 19/12, 20/12 e 19/12/2026, fora da ordem cronológica do restante da lista.',
        correcao: 'Lista reordenada por data de lançamento, dos mais antigos aos mais novos.',
        status: 'Corrigido',
      },
      {
        titulo: 'Bastidores do repositório desatualizados',
        onde: 'GitHub do portfólio',
        descricao:
          'A descrição do projeto ainda falava de outro site, o README estava desatualizado, havia nove imagens não usadas ocupando espaço e o link de GitHub de treze projetos estava cadastrado sem aparecer nos cards.',
        correcao:
          'Descrição e README atualizados, imagens sem uso removidas e botão "Código no GitHub" nos cards que têm repositório.',
        status: 'Corrigido',
      },
    ],
  },
];
