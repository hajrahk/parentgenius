import styles from './ResourceCard.module.css';

function ResourceCard({ image, title, description, price, oldPrice, author }) {
  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <img src={image} alt={title} />
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        <div className={styles.priceRow}>
          <span className={styles.price}>$ {price}</span>
          {oldPrice && <span className={styles.oldPrice}>$ {oldPrice}</span>}
        </div>
        <button className={styles.addBtn}>
          🛒 Add to basket
        </button>
      </div>
    </div>
  );
}

export default ResourceCard;