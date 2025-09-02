import React from 'react';
import styles from './Product.module.css';
import ProductCard from '../components/ProductCard/ProductCard';
import ProductCart from '../components/ProductCart/ProductCart';
import { CartProvider } from '../store/cartProvider';

const Product = () => {
  const [products, setProducts] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  const fetchProducts = async () => {
    try {
      const response = await fetch('http://localhost:9000/products');
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const data = await response.json();
      setProducts(data);
      // Simulamos una demora de 2 segundos para mostrar el loader
      await new Promise(resolve => setTimeout(resolve, 2000));
      setLoading(false);
    } catch (error) {
      setError(error.message);
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchProducts();
  }, []); // cuando se monta el elemento

  if (loading) return <div>Cargando productos...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <CartProvider>
      <div className={styles.container}>
        <div className={styles.leftSection}>
            {products.map(product => (
                    <ProductCard 
                        key={product.id}
                        id={product.id}
                        name={product.name}
                        description={product.description}
                        price={product.price}
                    />
                ))}
            </div>
            <div className={styles.rightSection}>
                <ProductCart />
            </div>
        </div>
    </CartProvider>
  );
};

export default Product;
