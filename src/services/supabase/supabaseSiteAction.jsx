import { useEffect, useState } from "react"
import { supabase } from "./supabaseClient"
import { InsertOnTable, RemoveFromTableWhere, SelectOnTableWhere } from "./supabaseActions"

export function GetUser () {

    // try to get from localStorage
    const user = JSON.parse(localStorage.getItem('local_user'))
    if (user) return user
    else GetUserSupabase()

    // get user auth with supabase
    const GetUserSupabase = async () => {
        supabase.auth.onAuthStateChange(async (event, session)=>{
        if (session){
            const { user } = session
            if (user) {
                localStorage.setItem(JSON.stringify(user))
                return user
            }
        }})
    }

    return null
}

export async function SetFavoriteItem (item_id) {
    const user = GetUser()
    const isFavorited = await SelectOnTableWhere('storeTest_favorites', 'item_id', 'item_id', item_id, true)
    if (isFavorited && isFavorited.item_id == item_id){
        RemoveFromTableWhere('storeTest_favorites', 'item_id', item_id)
        return false
    }else {
        if (user) {
            await InsertOnTable('storeTest_favorites', {user_uid: user.id, item_id: item_id }, ['id'])
            return true
        }
    }
}