import { useState } from 'react'
import { useCurrentUser } from '../../../customers/auth'

export const adminSections = [
  { id: 'site', label: 'Configurações do site', icon: 'fa-solid fa-sliders' },
  { id: 'home', label: 'Página inicial', icon: 'fa-solid fa-house' },
  { id: 'create-product', label: 'Adicionar produto', icon: 'fa-solid fa-bag-shopping' },
  { id: 'products', label: 'Produtos', icon: 'fa-solid fa-note-sticky' },
  { id: 'contact', label: 'Contato', icon: 'fa-solid fa-share-nodes' },
  { id: 'about', label: 'Sobre a loja', icon: 'fa-regular fa-address-card' },
  { id: 'buttons', label: 'Botões extras', icon: 'fa-solid fa-link' },
  { id: 'promotions', label: 'Promoções', icon: 'fa-solid fa-tag' },
  { id: 'shipping', label: 'Entregas', icon: 'fa-solid fa-truck' },
  { id: 'terms', label: 'Termos de uso', icon: 'fa-solid fa-file-lines' },
]

export function useAdminDashboardViewModel() {
  const { data: user } = useCurrentUser()
  const [activeSection, setActiveSection] = useState('home')
  const [navigationExpanded, setNavigationExpanded] = useState(true)

  return {
    activeSection,
    user,
    navigationExpanded,
    sections: adminSections,
    selectSection: setActiveSection,
    toggleNavigation: () => setNavigationExpanded(current => !current),
  }
}
