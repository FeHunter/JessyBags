# Feature: Afiliados

## Objetivo e status
Cadastro/programa de afiliados em `/Parceiro-Afiliado`, cuja rota está comentada em `App.jsx`; não presumir que o fluxo está publicado ou completo.

## Atual e MVVM
View existente em `pages/SalesAfiliates/Register/AfiliatesRegister`. Antes de ativar, identificar schema, consentimentos, regras de comissão, verificação e endpoint responsável. Proposta: feature `affiliates` com model de aplicação, AffiliateRepository, ViewModel de cadastro e View própria.

## Estados, segurança e migração
Definir formulário, duplicidade, revisão/aprovação e sucesso. Validar autorização e prevenção de fraude no servidor; não calcular/aprovar comissão no cliente. Reuso de inputs e feedback via shared. Aceite: contratos aprovados, rota autorizada, submissão persistida e estados documentados.

## Design/frontend
Wireframe, FAQ, termos e candidatura responsiva estão em [affiliates-design.md](./affiliates-design.md). Manter rota fora do router até existir um contrato de submissão aprovado.
