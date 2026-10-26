# Feature de rota: Sobre a loja

**Origem:** `src/pages/User/AboutMe`. **Destino:** `src/features/customers/about`. **Rota:** `/Sobre`.

## Responsabilidades e ações
- View apresenta blocos editoriais em ordem, alternando direção conforme índice.
- ViewModel consulta e ordena posts conforme o contrato backend; expõe loading, error e conteúdo vazio.
- Repository lê `get_about_me_posts`; componente `AboutContent` é UI local da feature após a migração.
- Alterações/editorial ficam em `features/admin/content-management`, sem write na página pública.

## Estado atual e migração
A rota usa `features/customers/about/views/AboutView` com repository e ViewModel próprios. Componentes visuais estão dentro da feature; shape e query key foram preservados.

## UI/UX
Veja o wireframe Sobre em [content-design.md](./content-design.md): leitura em blocos alternados no desktop, uma coluna no mobile, imagens fluidas e sem inversão que prejudique a ordem semântica.

## Aceite
Erro e falta de conteúdo são estados distintos; imagens têm alt vindo dos dados; View não importa serviço de dados.


## Contratos Supabase
Veja [base de dados por feature](../database/feature-data-map.md), [schema](../database/schema.md) e [RLS/funções](../database/security-and-functions.md).
