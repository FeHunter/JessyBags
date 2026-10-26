import * as yup from 'yup'

export const profileSchema = yup.object({
  name: yup.string().trim().required('Informe seu nome.').min(2, 'Use ao menos 2 caracteres.').max(60, 'Use no máximo 60 caracteres.'),
  phone: yup.string().required('Informe seu telefone celular.').matches(/^\d{2}9\d{8}$/, 'Use 11 dígitos, incluindo DDD.'),
})

export const addressSchema = yup.object({
  cep: yup.string().required('Informe o CEP.').matches(/^\d{8}$/, 'Use 8 números.'),
  street: yup.string().trim().required('Informe a rua.').min(2, 'Rua muito curta.'),
  number: yup.string().trim().required('Informe o número.').test('number-or-sn', 'Informe um número ou S/N.', value => /^(S\/N|SN|S\.N\.|[0-9A-Za-z/-]{1,10})$/i.test(value || '')),
  complement: yup.string().trim().max(60, 'Use no máximo 60 caracteres.'),
  neighborhood: yup.string().trim().required('Informe o bairro.').min(2, 'Bairro muito curto.'),
  city: yup.string().trim().required('Informe a cidade.').min(2, 'Cidade muito curta.'),
  state: yup.string().trim().max(30, 'Estado muito longo.'),
})
