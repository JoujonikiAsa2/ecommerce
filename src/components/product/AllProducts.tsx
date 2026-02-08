"use client"
import { useEffect, useState } from 'react'
import styles from "./ProductCard.module.css";
import { ProductCard, ProductSkeleton } from './ProductCard'

export default function AllProducts() {
    const [products, setProducts] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await fetch('/api/product?page=1&per_page=12')
                const data = await res.json()
                setProducts(Array.isArray(data) ? data : [])
            } catch (error: any) {
                console.error("Fetch error:", error)
                setError(error.message || "Failed to load products")
            } finally {
                setLoading(false)
            }
        }
        fetchProducts()
    }, [])

    if (error) {
        return (
            <div className="error-container" style={{ textAlign: 'center', padding: '4rem' }}>
                <h2 style={{ color: '#ef4444' }}>Oops! Something went wrong</h2>
                <p style={{ color: '#6b7280', marginTop: '1rem' }}>{error}</p>
                <button
                    onClick={() => window.location.reload()}
                    style={{
                        marginTop: '2rem',
                        padding: '0.75rem 1.5rem',
                        background: '#2563eb',
                        color: 'white',
                        border: 'none',
                        borderRadius: '0.5rem',
                        cursor: 'pointer'
                    }}
                >
                    Try Again
                </button>
            </div>
        )
    }

    return (
        <section className={styles.allProductsSection}>
            <div className={styles.container}>
                <div className={styles.sectionHeader}>
                    <h1 className={styles.title}>
                        Explore Our Collection
                    </h1>
                    <p className={styles.description}>
                        Discover premium quality products curated just for you. From latest trends to timeless classics.
                    </p>
                </div>

                <div className={styles.productGrid}>
                    {loading ? (
                        [...Array(8)].map((_, i) => <ProductSkeleton key={i} />)
                    ) : products.length > 0 ? (
                        products.map((product: any) => (
                            <ProductCard key={product.id} product={product} />
                        ))
                    ) : (
                        <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '4rem' }}>
                            <h3>No products found.</h3>
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}
