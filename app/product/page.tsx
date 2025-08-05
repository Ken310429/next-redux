import { notFound } from 'next/navigation'

interface Product {
  id: number;
  name: string;
  price: number;
}

export default async function product() {
  const fetchURL = 'http://localhost:5038/api/products'
  const res = await fetch(fetchURL, {
    cache: 'no-store',
  })
  if (!res.ok) return notFound()
    
  const products: Product[] = await res.json()

  return (
    <div>
      <h1>Products List</h1>
      <ul>
        {products.map((item) => (
          <li key={item.id}>
            {item.name} - ${item.price}
          </li>
        ))}
      </ul>
    </div>
  )
}