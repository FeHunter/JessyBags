import '../App.css'
import { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { AppProviders } from './providers/AppProviders'
import { AppRouter } from './router/AppRouter'
import { homeRepository } from '../features/customers/home/data/HomeRepository'

function StoreApp() {
  const { data } = useQuery({ queryKey: ['content', 'home-config'], queryFn: homeRepository.getConfig, staleTime: 60_000 })

  useEffect(() => {
    const colors = data?.color_pallet
    if (!colors) return
    const variables = {
      '--background-color': colors.bk_color,
      '--header-color': colors.hd_color,
      '--button-border': colors.main_color,
      '--button-color': colors.main_color,
      '--button-text-color': colors.btn_txt_color,
      '--text-color': colors.main_color,
      '--i-color': colors.main_color,
      '--box-shadow-color': colors.shadow_color,
      '--border-color': colors.borders_color,
    }
    Object.entries(variables).forEach(([name, value]) => {
      if (value) document.documentElement.style.setProperty(name, value)
    })
  }, [data])

  return <AppRouter />
}

export default function App() {
  return <AppProviders><StoreApp /></AppProviders>
}
