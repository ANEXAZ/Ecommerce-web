const LOW_STOCK = 5

interface StockLabelProps {
  stock: number
}

function StockLabel({ stock }: StockLabelProps) {
  if (stock === 0) return <span className="stock stock-out">Out of stock</span>
  if (stock <= LOW_STOCK) return <span className="stock stock-low">Only {stock} left</span>
  return <span className="stock">In stock</span>
}

export default StockLabel
