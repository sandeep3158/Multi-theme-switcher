import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '../app/store';

export const Home = () => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [products, setProducts] = useState<any[]>([]);
    const theme = useSelector((state: RootState) => state.theme.current);


  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <main className="mt-20 p-4">
      {theme === 'theme3' && <h2 className="text-3xl text-center mb-6 animate-bounce">🌈 Welcome to the Fun Theme! 🌈</h2>}
      <h2 className="text-2xl font-bold mb-4">Welcome Home</h2>
      <p className="mb-4">This is the homepage with sample content and product grid:</p>
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
        {products.slice(0, 8).map((product) => (
          <div key={product.id} className="border p-2 rounded shadow">
            <img src={product.image} alt={product.title} className="h-32 object-contain mx-auto" />
            <h3 className="text-sm mt-2 font-semibold">{product.title}</h3>
          </div>
        ))}
      </div>
    </main>
  );
};