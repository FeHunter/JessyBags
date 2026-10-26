# Feature: Conta e perfil

## Objetivo e rotas
Conta do cliente em `/Minha-Conta`, contendo perfil, telefone, endereço e preferências necessárias à compra. Dados pessoais exigem acesso restrito.

## Estrutura MVVM migrada
- `AccountRepository` faz sign-out, salva perfil com imagem e persiste endereço via Edge Functions Supabase. A permissão admin é consultada pela API pública de dados de `features/admin`.
- `useAccountViewModel` consome a sessão da feature auth, controla dialog/feedback, executa mutations e invalida `['user']` somente após sucesso.
- `model/validation.js` valida telefone, nome, CEP, endereço e estado sem depender de React.
- `AccountView` apresenta estados autenticado/anônimo/erro, perfil, atalhos e dialogs nativos acessíveis.
- `ProfileForm` e `AddressForm` são views de formulário; não fazem chamadas ao provedor.
- `useCurrentUser` em auth centraliza sessão e mantém `GetUser` como export temporário de compatibilidade para componentes ainda não migrados.

## Ações
Editar perfil com upload opcional, editar endereço, sair, navegar para favoritos/pedidos e abrir administração quando autorizado. Perfil/endereço são atualizados na interface após persistência bem-sucedida; falha mantém dialog/dados para correção ou retry. `/Minha-Conta` está protegido por `RequireAuth`.

## Dependências e estados
Auth é fonte da identidade; account mantém perfil de negócio. Cart deve consumir estado público de account/session e não acessar formulários. Estados incluem inicialização, anônimo, perfil incompleto, permissão admin pendente, save pendente/sucesso/erro e sessão expirada.

## Migração
`/Minha-Conta` usa `features/account`. Legados ainda usados apenas como shell visual/componente compartilhado: `StorePageLayout`; `UserPage` e os formulários antigos permanecem sem rota. `GetUser` agora delega a `features/auth/useCurrentUser`. Não registrar endereço/telefone em logs.

## Design/frontend
Layout de resumo, atalhos e edição de perfil/endereço em [commerce-design.md](./commerce-design.md#conta-minha-conta).

## Observações do código legado
O comportamento anterior de fechar modal/atualizar endereço em `finally` foi corrigido: apenas sucesso invalida a sessão e fecha o editor. Chamadas novas usam `supabase.functions.invoke`, evitando URL hardcoded. O formulário de endereço não consulta ViaCEP automaticamente, reduzindo o envio de CEP a terceiro; o cliente preenche os campos manualmente.

## Contratos Supabase
Veja [base de dados por feature](../database/feature-data-map.md), [schema](../database/schema.md) e [RLS/funções](../database/security-and-functions.md).
