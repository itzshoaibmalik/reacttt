import { createContext, useContext } from 'react'

const CurrencyContext = createContext()

export function CurrencyProvider({ children }) {
  const formatPrice = (priceInINR) => {
    // Format Indian Rupees with K notation
    const inThousands = priceInINR / 1000
    return `₹${inThousands.toFixed(0)}K`
  }

  const value = {
    formatPrice,
    currencySymbol: '₹'
  }

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  )
}

export function useCurrency() {
  const context = useContext(CurrencyContext)
  if (!context) {
    throw new Error('useCurrency must be used within a CurrencyProvider')
  }
  return context
}
