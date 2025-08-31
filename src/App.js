import React, { useState } from 'react';
import './App.css';
import mainLogo from './images/mainlogo.png'
import mainProduct from './images/mainProduct.png'
import product3 from './images/product3.png'
import product5 from './images/product5.png'
import product4 from './images/product4.png'
import beauty1 from './images/beauty1.png'
import beauty2 from './images/beauty2.png'
import beauty3 from './images/beauty3.png'
import colorLogo from './images/Colourclub Logo.png'
import moneybtn from './images/moneybtn.png'

const paymentOptions = [
    { id: 'onetime', title: 'One-time purchase', price: 55.88, subtitle: null },
    { id: 'subscribe', title: 'Subscribe & save', price: 44.70, subtitle: '20%' }
];

// --- Reusable SVG Icon Components ---
const UserIcon = () => <svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>;
const SearchIcon = () => <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>;
const CartIcon = () => <svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>;
const HamburgerIcon = () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>;
const InfoIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>;

// --- Header Component (with mobile menu logic) ---
const Header = () => {
    const [isMobileNavOpen, setMobileNavOpen] = useState(false);

    return (
        <header className="main-header">
            <div className="container">
                <nav className="main-nav">
                    <a href="/" className="nav-logo">
                        <img src={mainLogo} alt="New Zealand Honey Co. Logo" />
                    </a>
                    
                    {/* Desktop Navigation */}
                    <ul className="nav-links">
                        <li><a href="/shop">Shop</a></li>
                        <li><a href="/explore">Explore</a></li>
                        <li><a href="/about">About</a></li>
                    </ul>

                    <div className="nav-icons">
                        <a href="/account" aria-label="Account"><UserIcon /></a>
                        <a href="/search" aria-label="Search"><SearchIcon /></a>
                        <a href="/cart" aria-label="Cart" className="cart-icon">
                            <CartIcon />
                            <span className="cart-count">0</span>
                        </a>
                    </div>
                    
                    {/* Hamburger Menu Button */}
                    <button className="hamburger-menu" aria-label="Open menu" onClick={() => setMobileNavOpen(!isMobileNavOpen)}>
                        <HamburgerIcon />
                    </button>
                </nav>
            </div>
            {/* Mobile Navigation Dropdown */}
            <ul className={`mobile-nav-links ${isMobileNavOpen ? 'open' : ''}`}>
                <li><a href="/shop">Shop</a></li>
                <li><a href="/explore">Explore</a></li>
                <li><a href="/about">About</a></li>
                <li><a href="/contact">Contact</a></li>
            </ul>
        </header>
    );
};

// --- Modal Component ---
const InfoModal = ({ show, onClose }) => {
    // This check prevents the component from rendering if it's not supposed to be visible.
    if (!show) {
        return null;
    }

    return (
        // The overlay that covers the entire screen
        <div className="modal-overlay active" onClick={onClose}>
            {/* The content container for the modal */}
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                
                {/* UMF Section */}
                <div className="rating-section">
                    <p className="rating-description">
                        <strong>UMF</strong> is the strength and purity rating of Manuka honey.
                    </p>
                    <p className="rating-sub-description">
                        The higher the number, the greater the potency and rarity of Manuka honey.
                    </p>
                    <div className="scale-bar-wrapper">
                        <div className="scale-bar umf-scale"></div>
                    </div>
                    <div className="scale-labels">
                        <span>10+</span>
                        <span>15+</span>
                        <span>20+</span>
                        <span>24+</span>
                        <span>26+</span>
                        <span>28+</span>
                        <span>30+</span>
                    </div>
                </div>

                {/* MGO Section */}
                <div className="rating-section">
                    <p className="rating-description">
                        <strong>MGO</strong> is the key natural compound that gives Manuka honey its special <strong>antibacterial strength.</strong>
                    </p>
                    <p className="rating-sub-description">
                        The higher the number, the higher the antibacterial properties in the honey.
                    </p>
                    <div className="scale-bar-wrapper">
                        <div className="scale-bar mgo-scale"></div>
                    </div>
                     <div className="scale-labels">
                        <span>83+</span>
                        <span>263+</span>
                        <span>514+</span>
                        <span>829+</span>
                        <span>1122+</span>
                        <span>1282+</span>
                        <span>1450+</span>
                        <span>1620+</span>
                    </div>
                </div>
                
                {/* Close Button */}
                <button className="close-modal-button" onClick={onClose}>
                    Close
                </button>
            </div>
        </div>
    );
};

// --- Main App Component ---
function App() {
    const [isModalOpen, setModalOpen] = useState(false);
    // (Other states for product options would go here)
    const [quantity, setQuantity] = useState(1);
    const [selectedPayment, setSelectedPayment] = useState('onetime');
    return (
        <>
            <Header />
            <main>
                <section className="product-page">
                    <div className="container">
                        <div className="product-container">
                            {/* --- Product Gallery Column --- */}
                            <div className="product-gallery">
                                <div className="main-image-container">
                                    <img src={mainProduct} alt="Manuka Honey Jar" className="main-product-image" />

                                </div>
                            </div>

                            {/* --- Product Details Column --- */}
                            <div className="product-details">
                                <h1>Manuka Honey</h1>
                                <p className="subtitle">UMF™ 24+ MGO 1122+</p>
                                
                                <button className="info-button" onClick={() => setModalOpen(true)}>
                                    <InfoIcon />
                                    <span>What is UMF and MGO?</span>
                                </button>
                                <div className="product-subheading">
                                  <h2 className="optimiser-title">The Optimiser</h2>
                                  <div className="reviews">
                                      <div className="stars">★★★★★</div>
                                      <span className="review-count">825 REVIEWS</span>
                                  </div>
                              </div>

                                <p>For those times in life when quality comes first. This pure UMF™ 24+ Manuka
                                  Honey is powerfully active, sourced from wild and rugged locations around
                                  Aotearoa New Zealand and great for almost all uses. It has a full, delicious
                                  flavour and your body will love you for it.</p>

                                <div className="option-group">
                                    <h3>Variant: 125g | 4.4oz (SELECT ONE)</h3>
                                    <div className="size-selector">
                                        <div className="size-option selected"><img src={product3} alt="125g Jar" /></div>
                                        <div className="size-option"><img src={product4} alt="250g Jar" /></div>
                                        <div className="size-option"><img src={product5} alt="500g Jar" /></div>
                                    </div>
                                </div>
                                <div className="option-group">
                                    <h3>PAYMENT OPTIONS (SELECT ONE)</h3>
                                    <div className="payment-options-container">
                                        <div className="payment-options-selector">
                                            {paymentOptions.map((option) => (
                                                <button
                                                    key={option.id}
                                                    className={`payment-option ${selectedPayment === option.id ? 'selected' : ''}`}
                                                    onClick={() => setSelectedPayment(option.id)}
                                                >
                                                    <div className="payment-option-text">
                                                        <span>{option.title}</span>
                                                        {option.subtitle && <small>{option.subtitle}</small>}
                                                    </div>
                                                    <div className="payment-option-price">
                                                        ${option.price.toFixed(2)}
                                                        <span>USD</span>
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                        <div className="subscription-info">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 4v6h-6"></path><path d="M1 20v-6h6"></path><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path></svg>
                                            <span>What is a Subscription?</span>
                                        </div>
                                    </div>
                                </div>
                                {/* --- Quantity Selector & Main Add to Cart --- */}
                              <div className="actions">
                                  <div className="quantity-selector">
                                      <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
                                      <input type="number" value={quantity} readOnly />
                                      <button onClick={() => setQuantity(q => q + 1)}>+</button>
                                  </div>
                                  <button className="btn btn-primary">ADD TO CART</button>
                              </div>

                              {/* --- Beauty Bundle Section --- */}
                              <div className="bundle-section">
                                  <div className="bundle-header">
                                      <button className="bundle-nav">&lt;</button>
                                      <h2>Beauty Bundle</h2>
                                      <button className="bundle-nav">&gt;</button>
                                  </div>
                                  <div className="bundle-content">
                                      <div className="bundle-items">
                                          <div className="bundle-item">
                                              <img src={beauty1} alt="UMF 20+ Honey"/>
                                              <p>UMF 20+</p>
                                              <select className="size-dropdown" defaultValue="250g">
                                                  <option value="250g">250g</option>
                                                  <option value="500g">500g</option>
                                              </select>
                                          </div>
                                          <span className="plus-icon">+</span>
                                          <div className="bundle-item">
                                              <img src={beauty2} alt="UMF 24+ Honey"/>
                                              <p>UMF 24+</p>
                                              <select className="size-dropdown" defaultValue="250g">
                                                  <option value="250g">250g</option>
                                                  <option value="500g">500g</option>
                                              </select>
                                          </div>
                                          <span className="plus-icon">+</span>
                                          <div className="bundle-item">
                                              <img src={beauty3} alt="Wooden Dipper"/>
                                              <p>Wooden</p>
                                          </div>
                                      </div>
                                      <div className="bundle-purchase">
                                          <div className="bundle-pricing">
                                              <span className="original-price">$478.75 USD</span>
                                              <span className="current-price">$430.88 USD</span>
                                              <span className="save-badge">Save 10%</span>
                                          </div>
                                          <button className="btn btn-primary">ADD BUNDLE TO CART</button>
                                      </div>
                                  </div>
                              </div>

                              {/* --- Rewards Info Section --- */}
                              <div className="rewards-info">
                                  <img src={colorLogo} alt="Colourclub logo" className="rewards-logo"/>
                                  <span>Colourclub members earn up to</span>
                                  <span className="reward-points">56</span>
                                  <span>reward points when buy this item. Sign up or log in</span>
                              </div>

                              <hr className="section-divider"/>

                              {/* --- Delivery & Afterpay Section --- */}
                              <div className="shipping-info">
                                  <div className="delivery-details">
                                      <strong>DELIVERY</strong>
                                      <span>FREE DELIVERY ON ORDERS OVER $30</span>
                                  </div>
                                  <div className="delivery-details">
                                      <strong>ESTIMATED DELIVERY DATE:</strong>
                                      <span>Jun 9 - Jun 13 to</span>
                                  </div>
                              </div>
                              <div className="afterpay-info">
                                  <span>or 4 interest-free payments of $13.97 with</span>
                                  <img src={moneybtn} alt="Afterpay logo" className="afterpay-logo"/>
                                  <InfoIcon/>
                              </div>

                              <hr className="section-divider"/>

                              {/* --- UMF & Taste Scales --- */}
                              <div className="scale-display">
                                  <h3>UMF™ SCALE</h3>
                                  <div className="scale-labels">
                                      <span>UMF™ 10+</span>
                                      <span>UMF™ 15+</span>
                                      <span>UMF™ 20+</span>
                                      <span className="active">UMF™ 24+</span>
                                      <span>UMF™ 26+</span>
                                      <span>UMF™ 28+</span>
                                      <span>UMF™ 30+</span>
                                  </div>
                              </div>

                              <div className="scale-display">
                                  <h3>TASTE PROFILE</h3>
                                  <div className="taste-profile-bar">
                                      <div className="indicator-dot"></div>
                                  </div>
                                  <div className="scale-labels- extremes">
                                      <span>Clean & Intense</span>
                                      <span>Bold & Intense</span>
                                  </div>
                              </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <InfoModal show={isModalOpen} onClose={() => setModalOpen(false)} />
        </>
    );
}

export default App;