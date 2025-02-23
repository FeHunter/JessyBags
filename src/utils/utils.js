export function getNameAndSurname (fullName){
    const fullname = `${fullName}`
    let name = fullname.split(" ")
    return `${name[0]} ${name[1]}`
}

export function ConverterParaReal (value){
    return parseFloat(value).toLocaleString('pt-br',{style: 'currency', currency: 'BRL'})
}

export function NormalizePathToDataBase(path) {
    const withoutAccents = path.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    const sanitizedPath = withoutAccents.replace(/[.#$[\]\s]/g, '-')
    return sanitizedPath.toLowerCase()
}