import { useEffect, useState } from 'react'
import style from './ShippintOptionSelector.module.css'
import { OptionCard } from './OpitonCard'
import { ConverterParaReal } from '../../../../../../utils/utils'

/*
    option: arrays with options to selectd
    loadedSelection: pre loaded of preview selection
    getSelection: return the current selection to father element
    expand: initial state to expand options panel
    customStyle: custom style
*/

export function ShippintOptionSelector ({options, loadedSelection, getSelection, expand, customStyle}) {

    const [shippingOptions, setShippingOptions] = useState(null)
    const [selectedOption, setSelectedOption] = useState(loadedSelection) 
    const [expandOptions, setExpandOptions] = useState(expand && expand || false)

    // Read and filter options
    useEffect(()=>{
        if (options) {
            let list = []
            const ops = options.option == 'frenet' ? options.shipping.ShippingSevicesArray : options.shipping
            ops && ops.map((op)=> {
                let option
                if (options.option == 'frenet'){
                    option = {
                        carrier: `${op.Carrier} - ${op.ServiceDescription}`,
                        deliveryTime: `${op.OriginalDeliveryTime} ${op.OriginalDeliveryTime == 1 && "Dia" || "Dias"} Útil`,
                        value: parseFloat(op.ShippingPrice)
                    } 
                }else if (options.option == 'superfrete'){
                    option = {
                        carrier: `${op.company.name} - ${op.name}`,
                        deliveryTime: `${op.delivery_time} ${op.delivery_time == 1 && "Dia" || "Dias"} Útil`,
                        value: parseFloat(op.price)
                    } 
                }
                list.push(option)
            })
            setShippingOptions(list)
        }
    },[options])
    // // update first values and
    useEffect(()=>{
        if (loadedSelection !== selectedOption) setSelectedOption(loadedSelection)
        // if (shippingOptions && !selectedOption) setSelectedOption(shippingOptions[0])
    }, [shippingOptions])
    // return selected value
    useEffect(()=>{
        if (selectedOption) getSelection(selectedOption)
    },[selectedOption])

    return (
        <section className={`${style.container} ${customStyle}`}>
            <div className={style.selectionContainer} onClick={()=>{ setExpandOptions(!expandOptions) }}>
                {selectedOption
                    && <div className={style.selectOptionCard}>
                            <div className={style.selectedIcon} > <i class="fa-solid fa-truck-fast"></i> </div>
                            <p className={style.selectedCarrie}> {selectedOption.carrier} </p>
                            <p className={style.selectedDeliveryTime}> {selectedOption.deliveryTime} </p>
                            <p className={style.selectedPrice}> {ConverterParaReal(selectedOption.value)} </p>
                        </div>
                    || <p><i class="fa-solid fa-truck-fast"></i> Carregando Frete</p>
                }
                <div className={style.toggleIcon}>
                    {expandOptions
                        && <span> <i class="fa-solid fa-angle-up"></i> </span>
                        || <span> <i class="fa-solid fa-angle-down"></i> </span>
                    }
                </div>
            </div>
            {expandOptions && 
                 <div className={style.optionList}>
                    {shippingOptions && shippingOptions.map((op, i) => {
                        return op.value > 0 && <OptionCard
                            key={`op_${i}_shipping`}
                            option={op}
                            getOption={(op)=>{
                                setSelectedOption(op)
                                setExpandOptions(expand || false)
                            }}
                        />
                    })}
                </div>
            }
        </section>
    )
}