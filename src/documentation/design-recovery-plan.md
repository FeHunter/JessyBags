# Plano de recuperação visual do site

**Data da análise:** 2026-10-26  
**Referência:** [La Lune Brechó publicado](https://lalunejessybags.web.app/)  
**Escopo:** recompor a identidade visual e os layouts das views migradas em `src/features`, preservando contratos MVVM, rotas e comportamento.

## 1. Método e limites da comparação

- O deploy foi inspecionado na Home em viewport móvel; o navegador de inspeção reportou 419 × 622 px mesmo após solicitar viewport desktop, então a análise não afirma equivalência desktop pixel a pixel.
- Foi inspecionado o fluxo Home → detalhe do produto publicado. A página de produto permaneceu em “Preparando...” e apresentou campos incompletos (`Nome do produto`, preço inválido e sem estoque); o estado não é uma referência confiável de conteúdo, apenas de shell/identidade.
- As rotas de cliente autenticado e administração não são navegáveis sem sessão. Para essas telas, a comparação usa os wireframes existentes em `features/*-design.md` e os CSS/JSX locais.
- A referência remota e a aplicação local podem ter conteúdo dinâmico diferente. O objetivo é recuperar tokens, hierarquia, composição e tratamento responsivo, sem copiar dados de catálogo do deploy.

## 2. Evidências visuais do deploy

- Fundo marfim quente, tipografia editorial serifada e identidade roxa da marca.
- Header fino e compacto, com logo à esquerda e controles circulares de busca, favoritos, sacola e conta.
- Hero da Home com foto de campanha ocupando o topo, recorte diagonal roxo, título em destaque, link “Ver mais...” e avatar ilustrado.
- Mensagem editorial central “De uma dona para outra, sempre pronta para brilhar”, seguida por serviços de entrega e compra segura.
- Bloco de looks com imagem principal e composição de imagens secundárias; título e CTA centralizados.
- Seção de produtos com ação “Explorar opções”, cards de cantos arredondados, foto dominante, favoritos/adicionar sobre a foto e preço abaixo.
- Rodapé arredondado com canto diagonal roxo e grupos de atendimento, empresa e pagamento.
- Aviso de cookies é uma superfície fixa sobreposta, com texto e ações próprias; não deve alterar a composição do conteúdo da Home.

## 3. Diferenças encontradas no repositório

- `src/index.css` declara atualmente fundo branco, botão marrom e texto marrom (`#7f5946` / `#5B4B3A`), incompatíveis com a identidade roxa/marfim visível no deploy.
- Os componentes compartilhados legados de Header/Footer ainda guardam boa parte da composição real, mas as views MVVM têm CSS de composição simplificado; isso perde hierarquia, áreas, respiro e apresentação por breakpoint.
- Wireframes já cobrem Home/conteúdo, catálogo, produto, autenticação, favoritos, jornadas de compra/conta e administração, mas usam linguagem estrutural e precisam receber tokens e padrões de identidade comuns.
- O produto já tem zoom por hover solicitado anteriormente; essa interação deve ser preservada e encaixada no tratamento visual da galeria.
- `AppSettings.js` centraliza configuração pública, mas hoje não expõe tokens de identidade visual; a implementação deve adicionar uma fonte única de tema sem colocar paletas divergentes em cada feature.

## 4. Plano de implementação (ordem)

### Etapa A — identidade e shell compartilhado
1. Criar tokens globais de marca (marfim, roxo primário, roxos de apoio, texto, superfície, borda/sombra e tipografia) como fonte única de estilo e sincronizá-los com variáveis CSS.
2. Recalibrar `src/index.css` para remover a paleta marrom/branca e estabelecer o fundo/tipografia base observados.
3. Recuperar header, controles de navegação, largura/alinhamento do shell e rodapé da loja como elementos compartilhados, garantindo desktop e mobile.
4. Ajustar tipografia, foco, botões, superfícies, radius e sombra globais sem afetar estados funcionais.

### Etapa B — experiência de compra pública
1. Home: banner diagonal/editorial, mensagem e serviços, mosaico de looks, destaques, promoção, lançamentos.
2. Catálogo e favoritos: título, filtros, ordenação, grids e cards com foto dominante e ações sobrepostas coerentes com a Home.
3. Produto: galeria/detalhes em composição desktop de duas colunas e mobile empilhado; preservar zoom hover existente, miniaturas, frete, CTAs e estados de estoque/erro.
4. Conteúdo institucional: Sobre e Termos com largura de leitura, blocos editoriais e hierarquia consistente.

### Etapa C — conta, checkout e operação
1. Autenticação, conta, pedidos, carrinho e confirmação seguem a mesma marca, preservando as estruturas e estados definidos nos wireframes.
2. Admin, catálogo administrativo e entregas recebem shell e tokens consistentes, mantendo navegação/controles operacionais diferenciados do storefront.
3. Corrigir responsividade para layouts largos, tablets e telas estreitas, evitando overflow e preservando áreas de toque.

### Etapa D — documentação e verificação
1. Atualizar wireframes/regras visuais por feature após concluir cada grupo, descrevendo os componentes e responsabilidades usados.
2. Revisar que Views continuem sem lógica de dados e que a mudança fique em composição e CSS/tokens.
3. Rodar o build existente para detectar erros de integração; build não substitui validação manual dos breakpoints.

## 5. Critérios de aceite

- Paleta e tipografia local seguem a identidade visível no deploy.
- Todas as rotas/views MVVM usam o mesmo shell e componentes compartilhados onde aplicável.
- Home recupera a composição por blocos e os cards preservam estados/ações atuais.
- Produto mantém seleção de imagem e zoom por hover; touch não recebe comportamento hover obrigatório.
- Telas de cliente e admin seguem os wireframes responsivos existentes e mantêm guardas, ações e estados.
- Nenhum contrato de repository/ViewModel, rota ou autorização é alterado como efeito colateral visual.
- Limite de validação declarado: a inspeção remota observada foi móvel; rota pública de produto estava sem conteúdo carregado; rotas autenticadas/admin não foram comparadas visualmente com o deploy.

## Aplicação do plano

A base visual foi restaurada em `AppSettings.theme` + variáveis CSS globais. Home e shell continuam usando seus componentes compartilhados; telas MVVM de compra, conteúdo, conta e operação receberam superfícies e controles ligados aos tokens. O zoom hover da galeria foi mantido. A validação remota por viewport desktop e telas com sessão continua pendente por limitação do navegador de inspeção e estados de acesso.
