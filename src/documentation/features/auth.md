# Feature: Autenticação

## Objetivo e limites
Autenticar clientes por email/senha ou Google e iniciar cadastro. A feature não substitui controles de autorização do backend. Cadastro de perfil/endereço continua pertencendo à conta.

## Rotas e entradas
`/Login` renderiza `LoginView`; alternância login/cadastro acontece nessa rota para preservar os links atuais. Login e cadastro com sessão ativa redirecionam para `/Minha-Conta`. OAuth retorna para `${window.location.origin}/Minha-Conta`; a origem precisa estar permitida no Supabase.

## Estrutura MVVM migrada

| Arquivo | Responsabilidade |
|---|---|
| `model/validation.js` | Regras puras de email, senha, nome e confirmação; erros por campo. |
| `data/SupabaseAuthRepository.js` | Adaptador da feature para `supabase.auth`; normaliza erros conhecidos. |
| `data/AuthSessionRepository.js` | Lê sessão e perfil de `storeTest_user`, mapeia nome/foto para consumidor. |
| `viewmodels/useAuthViewModel.js` | Modo, valores, erros, pending, submissão, invalidação de sessão e navegação. |
| `viewmodels/useCurrentUser.js` | Query compartilhada `['user']` e listener para invalidar sessão em mudanças auth. |
| `views/LoginView.jsx` | Renderiza campos, mensagens e ações; não acessa SDK ou cache diretamente. |
| `shared/lib/supabaseClient.js` | Cliente de infraestrutura configurado por variáveis Vite. |

## Fluxos e contratos

- **Login:** valida -> `signInWithPassword` -> invalida `['user']` -> navega para conta.
- **Cadastro:** valida -> `signUp` com `displayName` em `user_metadata` -> sessão ativa navega; sem sessão exibe instrução para confirmar email.
- **Google:** inicia OAuth com retorno à conta; submissão fica bloqueada durante o redirecionamento.
- Erros conhecidos viram mensagens amigáveis; erros desconhecidos recebem mensagem genérica.
- A query `['user']` permanece compatível com páginas legadas. `services/supabase/supabaseClient.js` é um re-export temporário da instância compartilhada.

## Responsabilidades e ações do ViewModel

- `updateField(field, value)`: atualiza campo e limpa erros/feedback antigo.
- `submit(event)`: valida segundo modo, autentica ou cadastra, trata confirmação de email e navega.
- `signInWithGoogle()`: inicia OAuth na origem corrente.
- `changeMode(mode)`: alterna login/cadastro e limpa feedback.
- Expõe `values`, `fieldErrors`, `error`, `notice` e `isSubmitting` para a View.

## Estado da interface
Estados definidos: pronto, erro por campo, envio, erro de autenticação/OAuth e aviso de confirmação. Sessão atual e mudanças de auth agora pertencem à feature; logout é acionado pelo ViewModel de account. Rotas privadas de conta, favoritos, carrinho e pedidos usam `RequireAuth`; recuperação de senha ainda pendente.

## Design, layout e UI/UX
Ver [especificação visual e wireframes](./auth-design.md). A tela usa cartão central responsivo, inputs com labels, validação inline, CTA primário e OAuth secundário. `Button` e `TextField` ficam em `shared/ui`; Header/Footer são encapsulados temporariamente em `shared/layout/StorePageLayout`.

## Segurança e privacidade
Cliente Supabase lê `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`; ambas são variáveis frontend e não substituem RLS. Não registrar tokens. OAuth redirect precisa estar cadastrado. A senha mantém os requisitos anteriores.

## Migração e aceite
Migrado para `src/features/customers/auth`; `/Login` preservado. Sessão fornecida pelo hook público da feature; query e redirecionamentos permanecem compatíveis. Recuperação de senha é pendência separada.

## Pendências
- Definir recuperação de senha e proteção para rotas privadas administrativas/pagamento.
- Confirmar confirmação de email e criação de perfil.
- Comparar com a referência quando o ZIP estiver acessível. Ver [nota de referência](../auth-reference.md).

## Contratos Supabase
Veja [base de dados por feature](../database/feature-data-map.md), [schema](../database/schema.md) e [RLS/funções](../database/security-and-functions.md).
