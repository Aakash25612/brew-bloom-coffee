import { createContext, useContext, useMemo, useReducer } from 'react'
import { calculateItemPrice } from '../data/menu'

const CartContext = createContext(null)

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { item, options, quantity = 1 } = action.payload
      const unitPrice = calculateItemPrice(item, options)
      const cartId = `${item.id}-${JSON.stringify(options)}`

      const existing = state.items.find((i) => i.cartId === cartId)
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.cartId === cartId
              ? { ...i, quantity: i.quantity + quantity }
              : i
          ),
        }
      }

      return {
        ...state,
        items: [
          ...state.items,
          {
            cartId,
            item,
            options,
            quantity,
            unitPrice,
          },
        ],
      }
    }
    case 'UPDATE_QUANTITY': {
      const { cartId, quantity } = action.payload
      if (quantity <= 0) {
        return {
          ...state,
          items: state.items.filter((i) => i.cartId !== cartId),
        }
      }
      return {
        ...state,
        items: state.items.map((i) =>
          i.cartId === cartId ? { ...i, quantity } : i
        ),
      }
    }
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter((i) => i.cartId !== action.payload.cartId),
      }
    case 'CLEAR_CART':
      return { ...state, items: [] }
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] })

  const value = useMemo(() => {
    const itemCount = state.items.reduce((sum, i) => sum + i.quantity, 0)
    const subtotal = state.items.reduce(
      (sum, i) => sum + i.unitPrice * i.quantity,
      0
    )
    const tax = subtotal * 0.0875
    const total = subtotal + tax

    return {
      items: state.items,
      itemCount,
      subtotal,
      tax,
      total,
      addItem: (item, options, quantity) =>
        dispatch({ type: 'ADD_ITEM', payload: { item, options, quantity } }),
      updateQuantity: (cartId, quantity) =>
        dispatch({ type: 'UPDATE_QUANTITY', payload: { cartId, quantity } }),
      removeItem: (cartId) =>
        dispatch({ type: 'REMOVE_ITEM', payload: { cartId } }),
      clearCart: () => dispatch({ type: 'CLEAR_CART' }),
    }
  }, [state.items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within CartProvider')
  }
  return context
}
