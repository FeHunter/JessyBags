export function getNameAndSurname (fullName){
    const fullname = `${fullName}`
    let name = fullname.split(" ")
    return `${name[0]} ${name[1]}`
}

export function ConverterParaReal (value){
    return parseFloat(value).toLocaleString('pt-br',{style: 'currency', currency: 'BRL'})
}
export function NormalizePathToDataBase(path) {
    const withoutAccents = `${path}`.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    const sanitizedPath = withoutAccents.replace(/[.#$[\]\s]/g, '-')
    return sanitizedPath.toLowerCase()
}
export function NormalizeText(text) {
    return `${text}`
        .normalize('NFD')                    // separa caracteres e acentos
        .replace(/[\u0300-\u036f]/g, '')     // remove os acentos
        .replace(/[^a-zA-Z0-9\s]/g, '')     // remove caracteres especiais
        .replace(/\s+/g, ' ')               // colapsa espaços duplos
        .trim()                             // remove espaços das bordas
        .toLowerCase()
}
export const GetCharOfString = (string, size) => {
    let text = []
    for (let index = 0; index <= size; index++) {
        text.push(string[index])
    }
    return [...text, '...']
}
export const ConvertCentsToReal = (cents) => { return (cents / 100).toFixed(2) }
export const SanitizePhoneNumber = (phone) => { return `${phone}`.replace(/\D/g, '') }