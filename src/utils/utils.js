export function getNameAndSurname (fullName){
    const fullname = `${fullName}`
    let name = fullname.split(" ")
    return `${name[0]} ${name[1]}`
}

export function ConverterParaReal (value){
    return parseFloat(value).toLocaleString('pt-br',{style: 'currency', currency: 'BRL'})
}