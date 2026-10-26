# Referência de auth e documentação pendente

## Disponibilidade do material

A solicitação apontou para `C:/dev/week_end_app/src/features/auth.zip`, mas o arquivo não estava presente nesse local durante a análise e não foi encontrado sob `C:/dev/week_end_app`. Portanto, não foi possível abrir ou comparar a estrutura real, nem verificar o padrão de documentação anexado. Solicitar novamente o ZIP ou os arquivos extraídos antes de considerar esta seção equivalente à referência.

## O que é observável neste projeto

- `src/pages/User/LoginPage/LoginPage.jsx` alterna entre login e cadastro.
- `src/components/Forms/LoginForm/LoginForm.jsx` usa Formik/Yup, email/senha, OAuth Google, Supabase Auth, toast, navegação e invalidação de cache.
- `src/components/Forms/SignInForm/SignInForm.jsx` é o formulário de cadastro relacionado.
- `src/services/supabase/supabaseClient.js` configura o cliente utilizado por auth e outras features.
- `src/services/supabase/supabaseSiteAction` possui `GetUser` usado por outras telas; inspecionar esse arquivo ao migrar sessão.

Esse fluxo atualmente mistura View, validação, chamadas de provedor, efeitos de navegação, toast e cache. Não é uma feature MVVM isolada.

## Contrato provisório proposto

```text
features/auth/
  model/
    authValidation.js
    authErrors.js
  data/
    AuthRepository.js
    SupabaseAuthRepository.js
    authMappers.js
  viewmodels/
    useLoginViewModel.js
    useRegisterViewModel.js
    useSessionViewModel.js
  views/
    LoginView.jsx
    RegisterForm.jsx
    LoginForm.jsx
  index.js
  README.md
```

ViewModel expõe os estados do formulário, erro amigável e comandos de login email/senha, OAuth, cadastro, logout e sessão conforme o escopo validado. Repository encapsula `supabase.auth`; nunca expõe o cliente à View. Callback de login invalida/atualiza queries de usuário e controla destino por uma política clara. Proteger rotas no app/router, não somente ocultar botões.

## Questões a confirmar com o ZIP e com o produto

- Convenção MVVM exata e se a referência usa arquivos `model`, `view`, `viewmodel` ou outro formato.
- Fluxos suportados: cadastro, verificação de email, recuperação, OAuth, logout, sessão expirada e exclusão.
- Política de redirecionamento e rotas privadas.
- Perfil de cliente criado no primeiro login e responsabilidade pelo provisionamento.
- Formato de erro e regras de senha esperadas pelo backend.
- Padrão de testes e documentação exigidos na feature de referência.

## Segurança

Usar URL/chave pública via ambiente e confirmar RLS/Edge Functions. Nunca mover credencial privilegiada para código cliente. OAuth `redirectTo` deve vir de configuração permitida e ser validado com os redirects cadastrados no provedor. Não registrar tokens ou dados de autenticação em logs.
