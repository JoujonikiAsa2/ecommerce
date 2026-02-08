"use client"
import styles from './ProductCard.module.css'

interface ProductCardProps {
    product: any
}

export const ProductCard = ({ product }: ProductCardProps) => {
    const {
        name,
        price,
        regular_price,
        on_sale,
        images,
        average_rating,
        categories
    } = product;

    const imageUrl = images?.[0]?.src || 'https://via.placeholder.com/300';
    const hasDiscount = on_sale && regular_price && regular_price !== price;

    return (
        <div className={styles.productCard}>
            <div className={styles.productImageContainer}>
                {on_sale && <span className={styles.productBadge}>Sale</span>}
                <button className={styles.productWishlist} aria-label="Add to wishlist">
                    <svg fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                </button>
                <img
                    src={imageUrl}
                    alt={name}
                    className={styles.productImage}
                    loading="lazy"
                />
            </div>

            <div className={styles.productInfo}>
                <span className={styles.productCategory}>
                    {categories?.[0]?.name || 'Uncategorized'}
                </span>
                <h3 className={styles.productTitle} title={name}>
                    {name}
                </h3>

                <div className={styles.productRating}>
                    {[...Array(5)].map((_, i) => (
                        <span key={i} className={styles.star}>
                            {i < Math.floor(Number(average_rating) || 0) ? '★' : '☆'}
                        </span>
                    ))}
                    <span className={styles.ratingValue}>({average_rating || 0})</span>
                </div>

                <div className={styles.productPriceRow}>
                    <div className={styles.priceContainer}>
                        <span className={styles.salePrice}>${price}</span>
                        {hasDiscount && (
                            <span className={styles.regularPrice}>${regular_price}</span>
                        )}
                    </div>
                    <button className={styles.addToCartBtn}>
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                        </svg>
                        Add
                    </button>
                </div>
            </div>
        </div>
    )
}

export const ProductSkeleton = () => (
    <div className={styles.productCard}>
        <div className={`${styles.productImageContainer} ${styles.skeleton}`}></div>
        <div className={styles.productInfo}>
            <div className={`${styles.productCategory} ${styles.skeleton}`} style={{ width: '40%', height: '12px', marginBottom: '10px' }}></div>
            <div className={`${styles.productTitle} ${styles.skeleton}`} style={{ width: '90%', height: '20px', marginBottom: '15px' }}></div>
            <div className={`${styles.productRating} ${styles.skeleton}`} style={{ width: '60%', height: '15px', marginBottom: '20px' }}></div>
            <div className={styles.productPriceRow}>
                <div className={styles.skeleton} style={{ width: '30%', height: '24px' }}></div>
                <div className={styles.skeleton} style={{ width: '40%', height: '36px', borderRadius: '0.75rem' }}></div>
            </div>
        </div>
    </div>
)
