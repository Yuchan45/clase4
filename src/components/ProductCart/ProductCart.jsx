import styles from './ProductCart.module.css';
import { useCart } from '../../store/cartProvider';

const ProductCart = () => {
  const { cartItems, removeFromCart, clearCart, getTotal } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className={styles.cart}>
        <h2 className={styles.title}>Carrito de Compras</h2>
        <p className={styles.empty}>No hay productos en el carrito</p>
      </div>
    );
  }

  return (
    <div className={styles.cart}>
      <h2 className={styles.title}>Carrito de Compras</h2>
      <div className={styles.items}>
        {cartItems.map(item => (
          <div key={`cart-item-${item.id}`} className={styles.cartItem}>
            <div className={styles.itemInfo}>
              <h3 key={`name-${item.id}`}>{item.name}</h3>
              <p key={`desc-${item.id}`}>{item.description}</p>
              <p key={`qty-${item.id}`}>Cantidad: {item.quantity}</p>
              <p key={`price-${item.id}`} className={styles.price}>
                ${(item.price * item.quantity).toFixed(2)}
              </p>
            </div>
            <button 
              key={`btn-${item.id}`}
              className={styles.removeButton}
              onClick={() => removeFromCart(item.id)}
            >
              Eliminar
            </button>
          </div>
        ))}
      </div>
      <div className={styles.cartFooter}>
        <p className={styles.total}>Total: ${getTotal().toFixed(2)}</p>
        <button 
          className={styles.clearButton}
          onClick={clearCart}
        >
          Vaciar carrito
        </button>
      </div>
    </div>
  );
};

export default ProductCart;
