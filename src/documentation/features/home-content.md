# Conteúdo público — registro da estrutura anterior

Home, Sobre e Termos foram re-homed em features próprias: `features/home`, `features/about` e `features/terms-of-use`. Este documento fica como visão conjunta das consultas de configuração e do design editorial durante a transição; a referência operacional de cada feature está nos documentos individuais.

- [Home](./home.md)
- [Sobre](./about.md)
- [Termos de uso](./terms-of-use.md)
- [Wireframes de conteúdo](./content-design.md)

A query da configuração é compartilhada como cache de servidor (`['content','home-config']`); os repositories são separados por feature, e o router importa as APIs públicas individuais. Widgets de catálogo, `AboutContent` e `TermCard` ainda precisam sair das pastas antigas.
