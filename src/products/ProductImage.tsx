import { useState } from 'react'

interface ProductImageProps {
  url: string | null
  alt: string
}

function ProductImage({ url, alt }: ProductImageProps) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null)

  if (!url || url === failedUrl) return <div className="product-image">No image</div>
  return <img className="product-image" src={url} alt={alt} loading="lazy" onError={() => setFailedUrl(url)} />
}

export default ProductImage
