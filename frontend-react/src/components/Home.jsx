export default function Home() {
  return (
    <>
      <h2> Welcome to Dental Inventory</h2>
      <div
        id="homeCarousel"
        className="carousel slide"
        data-bs-ride="carousel"
        data-bs-interval="3000"
      >
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img
              src="../../public/List.png"
              className="d-block w-100"
              alt="Items list picture"
            />
            <div className="carousel-caption d-block">
              <h5>Stock of Dental Items</h5>
            </div>
          </div>

          <div className="carousel-item">
            <img
              src="../../public/stock.png"
              className="d-block w-100"
              alt="Stock picture"
            />
            <div className="carousel-caption d-block">
              <h5>Detailed Information of the products</h5>
            </div>
          </div>

          <div className="carousel-item">
            <img
              src="../../public/alert.png"
              className="d-block w-100"
              alt="Low stock alert picture"
            />
            <div className="carousel-caption d-block">
              <h5>Low Stock Control</h5>
            </div>
          </div>

          <div className="carousel-item">
            <img
              src="../../public/orders.png"
              className="d-block w-100"
              alt="Orders picture"
            />
            <div className="carousel-caption d-block">
              <h5>Keep Track of Orders and Providers</h5>
            </div>
          </div>
        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#homeCarousel"
          data-bs-slide="prev"
          aria-label="Previous slide"
        >
          <span className="carousel-control-prev-icon"></span>
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#homeCarousel"
          data-bs-slide="next"
          aria-label="Next slide"
        >
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>
    </>
  );
}
