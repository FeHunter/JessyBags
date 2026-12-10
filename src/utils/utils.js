export function getNameAndSurname (fullName){
    const fullname = `${fullName}`
    let name = fullname.split(" ")
    return `${name[0]} ${name[1]}`
}

export function ConverterParaReal (value){
    // Never render R$NaN: while a price is still loading (null/undefined)
    // return an empty string so the caller shows nothing instead of a
    // broken placeholder price.
    if (value === null || value === undefined || value === "") return ""
    const parsed = parseFloat(value)
    if (Number.isNaN(parsed)) return ""
    return parsed.toLocaleString('pt-br',{style: 'currency', currency: 'BRL'})
}
export function NormalizePathToDataBase(path) {
    const withoutAccents = `${path}`.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    const sanitizedPath = withoutAccents.replace(/[.#$[\]\\s]/g, '-')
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
// Stem a single normalized word so diminutives match their base form:
// "bolsinha" -> "bols", "bolsa" -> "bols", "calca" -> "calc".
// Only strips Portuguese diminutive suffixes, a plural "s" and a final
// vowel, so unrelated words keep distinct stems.
export function StemWord(word) {
    let stem = `${word}`.toLowerCase()
    for (const suffix of ['zinha', 'zinho', 'inha', 'inho', 'ita', 'ito']) {
        if (stem.length > suffix.length + 1 && stem.endsWith(suffix)) {
            stem = stem.slice(0, -suffix.length)
            break
        }
    }
    if (stem.length > 2 && stem.endsWith('s')) stem = stem.slice(0, -1)
    if (stem.length > 2 && /[aeo]$/.test(stem)) stem = stem.slice(0, -1)
    return stem
}
// Accent-insensitive, stemmed search: every word in `term` must match
// (as a prefix, or vice versa) some word in `searchableText`.
// "bolsa" matches "Bolsinha de Mão" (bols == bols), "calca" matches
// "Calça Jeans", and exact matches keep working as before.
export function MatchesSearchTerm(searchableText, term) {
    const normalizedTerm = NormalizeText(term || '')
    if (!normalizedTerm) return true
    const termStems = normalizedTerm.split(' ').map(StemWord)
    const textStems = NormalizeText(searchableText || '').split(' ').map(StemWord)
    return termStems.every((termStem) =>
        textStems.some((textStem) => textStem.startsWith(termStem) || termStem.startsWith(textStem))
    )
}
export const GetCharOfString = (string, size) => {
    let text = []
    for (let index = 0; index <= size; index++) {
        text.push(string[index])
    }
    return [...text, '...']
}
export function CalculateDiscountWithSalesTags (sales_tags = [], item_price = 0){
    /*
        total_off -> calculate all tags sales_tags
        discount -> calculate total of the discount to apply
        price_discount -> final price with discount
    */
   if (!sales_tags) {
    return { total_off: 0, discount: 0, price_discount: 0 }
   }
    if (sales_tags.length > 0) {
        let total_off = 0
        // calculate total off by sales tags
        for (const off of sales_tags){
            total_off += parseFloat(off.sales_off)
        }
        // calculate discount
        const discount = (parseFloat(item_price).toFixed(2) / 100) * total_off.toFixed(2)
        const finalPrice = parseFloat(item_price).toFixed(2) - discount
        return { total_off, discount, price_discount: finalPrice }
    }else {
        return { total_off: 0, discount: 0, price_discount: 0 }
    }
}
export const ConvertCentsToReal = (cents) => { return (cents / 100).toFixed(2) }
export const SanitizePhoneNumber = (phone) => { return `${phone}`.replace(/\D/g, '') }
