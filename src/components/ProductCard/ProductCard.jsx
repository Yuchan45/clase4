import styles from './ProductCard.module.css';
import { useCart } from '../../store/cartProvider';

const ProductCard = ({ id, name, description, price }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({ id, name, description, price });
  };

  return (
    <div className={styles.card}>
      <h2 className={styles.title}>{name}</h2>
      <p className={styles.description}>{description}</p>
      <p className={styles.price}>${price}</p>
      <button 
        className={styles.button}
        onClick={handleAddToCart}
      >
        Agregar al carrito
      </button>
    </div>
  );
};

export default ProductCard;
