import React, { useEffect, useState } from "react"
import style from "./ListWithPage.module.css"
import { ButtonListChange } from "../Buttons/Buttons"

export function ListWithPage({ items = [], itemsPerPage = 8, renderItem }) {
    const [currentPage, setCurrentPage] = useState(1)
    const [pageButtons, setPageButtons] = useState([])
    const [paginatedItems, setPaginatedItems] = useState([])

    useEffect(() => {
        const totalPages = Math.ceil(items.length / itemsPerPage)
        const buttons = Array.from({ length: totalPages }, (_, i) => i + 1)
        setPageButtons(buttons)
        setCurrentPage(1) // Reset to first page
    }, [items, itemsPerPage])

    useEffect(() => {
        const start = (currentPage - 1) * itemsPerPage
        const end = start + itemsPerPage
        setPaginatedItems(items.slice(start, end))
        const top_element = window.document.getElementById('itemsGrid');
        if (top_element) {
            top_element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    }, [currentPage, items, itemsPerPage])

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber)
    }

    return (
        <div className={style.paginationContainer}>
            <div className={style.itemsGrid} id="itemsGrid">
                {paginatedItems.map((item, index) => renderItem(item, index))}
            </div>

            {/* Controle de páginas */}
            <div className={style.listNavigation}>
                <p>Página {currentPage} de {pageButtons.length}</p>
                <div className={style.listNavigationButtons}>
                    {pageButtons.map((btn, index) => (
                        <ButtonListChange
                            key={`ButtonPage_${index}`}
                            label={btn}
                            onClick={() => handlePageChange(btn)}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}