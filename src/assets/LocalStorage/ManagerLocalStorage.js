/*
Salvar e carregar facilmente dados do localstorage
*/
export function SaveOnLocalStorage ({saveAsName, item}){
    localStorage.setItem(saveAsName, JSON.stringify(item))
}
export function LoadOnLocalStorage ({loadItemName}){
    return JSON.parse(localStorage.getItem(loadItemName))
}
export function DeleteOnLocalStorage({ItemName}){
    localStorage.removeItem(ItemName)
    console.log(`${ItemName} was deleted`)
}