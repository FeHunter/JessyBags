import { CRUD_DB } from '../_shared/crud/crud.ts'

type Payload = {
    title: string,
    text: string,
    action: string,
}

export async function TermsOfUse(body: Payload) {
    if (!body.title?.trim() || !body.text?.trim()) {
        throw new Error('Body incompleto para salvar Termo')
    }

    const {action, ...body_table} = body
    const now = new Date()
    body_table.updated_at = now.toISOString()
    const res = await CRUD_DB(action, 'storeTest_terms', body_table, '', '', [])
    console.log('CRUD save Term: ', res)
}