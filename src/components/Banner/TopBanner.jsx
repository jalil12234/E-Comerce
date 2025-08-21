
import './TopBanner.css';

const TopBanner = () => {
  return (
    <div className="top-banner">
      <div className="banner-content">
        <span>
          Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%! <strong>ShopNow</strong>
        </span>
        <select className="language-select">
          <option value="en">English</option>
          <option value="fr">French</option>
          <option value="es">Spanish</option>
          <option value="de">German</option>
          <option value="ar">Arabic</option>
        </select>
      </div>
    </div>
  );
};

export default TopBanner;
