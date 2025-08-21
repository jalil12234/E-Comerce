import './BestSelling.css';

export const products = [
  {
    id: 1,
    image: "/jacket.png",
    title: "The North Coat",
    price: "$499",
    discount: "$399",
    rating: 4.5,
  },
  {
    id: 2,
    image: "/bag.png",
    title: "Gucci duffle Bag",
    price: "$899",
    discount: "$749",
    rating: 4.2,
  },
  {
    id: 3,
    image: "/speaker.png",
    title: "RGB Liquid CPU Cooler",
    price: "$199",
    discount: "$149",
    rating: 4.0,
  },
  {
    id: 4,
    image: "/bookself.png",
    title: "Small Book Self",
    price: "$129",
    discount: "$99",
    rating: 4.3,
  },
];

const BestSelling = () => {
  return (
    <div className="product-section">
      <div className="today">
        <img src="/Rectangle.png" alt="Today" height="40px" />
        <p>This Month</p>
      </div>

      <div className="best-selling-row">
        <h2 className="section-title">Best Selling Products</h2>
        <button className="view-all-btn">View All</button>
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.title} />
            <h3>{product.title}</h3>
            <div className="price-row">
              <span className="discounted">{product.discount}</span>
              <span className="original">{product.price}</span>
            </div>
            <div className="rating">
              {Array.from({ length: 5 }, (_, i) => (
                <span
                  key={i}
                  className={
                    i < Math.floor(product.rating) ? 'star active' : 'star'
                  }
                >
                  ★
                </span>
              ))}
              <span className="rating-value">({product.rating})</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BestSelling;
