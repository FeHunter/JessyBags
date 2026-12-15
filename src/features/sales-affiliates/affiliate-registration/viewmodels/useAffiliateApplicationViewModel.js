import { useState } from 'react'

export function useAffiliateApplicationViewModel() {
  const [openFaq, setOpenFaq] = useState(null)
  const [termsOpen, setTermsOpen] = useState(false)
  return {
    openFaq,
    termsOpen,
    toggleFaq: index => setOpenFaq(current => current === index ? null : index),
    toggleTerms: () => setTermsOpen(current => !current),
    setTermsOpen,
  }
}
