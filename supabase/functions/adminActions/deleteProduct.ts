import { createClient } from "https://esm.sh/@supabase/supabase-js@2"

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
)

const BUCKET = "storeTest_Images"

type Payload = {
  config_id: number
  id: number
}

export async function DeleteProductById(body: Payload) {
  try {
    
    const folderPath = `produtos/${body.id}`
    await deleteFolder(folderPath)
    const { error } = await supabase.from("storeTest_itens").delete().eq("id", body.id)
    if (error) {
      console.log("Erro ao deletar produto:", error.message)
      throw error
    }
    return true

  } catch (err: any) {
    console.log("Erro geral:", err.message)
    throw new Error(err.message)
  }
}

async function deleteFolder(path: string) {
  let offset = 0
  const limit = 1000

  while (true) {
    const { data, error } = await supabase.storage
      .from(BUCKET)
      .list(path, { limit, offset })

    if (error) throw error
    if (!data || data.length === 0) break

    const filesToDelete: string[] = []

    for (const item of data) {
      const fullPath = `${path}/${item.name}`

      if (item.id === null) {
        // 📁 subpasta
        await deleteFolder(fullPath)
      } else {
        filesToDelete.push(fullPath)
      }
    }

    if (filesToDelete.length > 0) {
      const { error } = await supabase.storage
        .from(BUCKET)
        .remove(filesToDelete)

      if (error) throw error
    }

    if (data.length < limit) break
    offset += limit
  }
}