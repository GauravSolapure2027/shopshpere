
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { useState } from 'react';
import { useShop } from '../context/ShopContext';

export default function ProductCard({ product, index = 0 }) {
    const { addToCart } = useShop();
    const [liked, setLiked] = useState(false);
    const [imageFailed, setImageFailed] = useState(false);

    const image =
        product.imageUrl ||
        product.image_url ||
        product.image ||
        '';

    return (
        <article className="product-card">
            <div className="product-image-wrap">
                <Link to={`/product/${product.id}`}>
                    {!imageFailed && image ? (
                        <img
                            src={image}
                            alt={product.name}
                            loading="lazy"
                            className="product-image"
                            onError={() => setImageFailed(true)}
                        />
                    ) : (
                        <div className="product-image-placeholder">
                            <ShoppingBag size={36} />
                            <span>Image unavailable</span>
                        </div>
                    )}
                </Link>

                {index < 2 && (
                    <span className="product-tag">
            {index === 0 ? 'POPULAR' : 'JUST IN'}
          </span>
                )}

                <button
                    className={`wish-btn ${liked ? 'liked' : ''}`}
                    onClick={() => setLiked(!liked)}
                    aria-label="Add to wishlist"
                >
                    <Heart
                        size={17}
                        fill={liked ? 'currentColor' : 'none'}
                    />
                </button>

                <button
                    className="quick-add"
                    onClick={() => addToCart(product)}
                    disabled={!product.active || product.stock < 1}
                >
                    <ShoppingBag size={16} />
                    Add to bag
                </button>
            </div>

            <div className="product-info">
                <div className="product-category">
                    {product.category || 'DISCOVER'}
                </div>

                <Link
                    to={`/product/${product.id}`}
                    className="product-name"
                >
                    {product.name}
                </Link>

                <div className="product-meta">
                    <strong>
                        ₹{Number(product.price || 0).toLocaleString('en-IN')}
                    </strong>

                    <span>
            <Star size={13} fill="currentColor" />
            4.8
          </span>
                </div>
            </div>
        </article>
    );
}