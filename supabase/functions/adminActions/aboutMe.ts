import { CRUD_DB } from '../_shared/crud/crud.ts'

type Payload = {
    title: string,
    text: string,
    action: string,
}

export async function SaveAboutMePost(body: Payload, file: any) {
    if (!body.title?.trim() || !body.text?.trim()) {
        throw new Error('Body incompleto para salvar Post')
    }

    const {action, ...body_table} = body
    const res = await CRUD_DB(action, 'storeTest_about_me_posts', body_table, 'storeTest_Images', 'posts', [file])
    console.log('CRUD save post: ', res)
}