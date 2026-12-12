import "./orders.css";
import { Header } from "../../components/header";
import { useEffect, useState } from "react";
import axios from "axios";
import dayjs from "dayjs";
import { FormatCurrency } from "../../utils/formatcurrency";
import { Link } from "react-router";

export function Orders({ cart }) {
  const [orders, setorders] = useState(null);
  useEffect(() => {
    const orders = async () => {
      const fetch = await axios.get("/api/orders?expand=products");
      setorders(fetch.data);
    };
    orders();
  });
  return (
    <>
      <title>Orders</title>
      <Header cart={cart} />
      <link rel="shortcut icon" href="orders-favicon.png" type="image/x-icon" />
      <div className="orders-page">
        <div className="page-title">Your Orders</div>

        <div className="orders-grid">
          {orders &&
            orders.map((items) => {
              return (
                <div key={items.id} className="order-container">
                  <div className="order-header">
                    <div className="order-header-left-section">
                      <div className="order-date">
                        <div className="order-header-label">Order Placed:</div>
                        <div>{dayjs(items.orderTimeMs).format("MMMM D")}</div>
                      </div>
                      <div className="order-total">
                        <div className="order-header-label">Total:</div>
                        <div>{FormatCurrency(items.totalCostCents)}</div>
                      </div>
                    </div>

                    <div className="order-header-right-section">
                      <div className="order-header-label">Order ID:</div>
                      <div>{items.id}</div>
                    </div>
                  </div>

                  <div className="order-details-grid">
                    {items.products.map((each) => {
                      return (
                        <>
                          <div
                            key={each.productId}
                            className="product-image-container"
                          >
                            <img src={each.product.image} />
                          </div>

                          <div className="product-details">
                            <div className="product-name">
                              {each.product.name}
                            </div>
                            <div className="product-delivery-date">
                              Arriving on:
                              {dayjs(each.estimatedDeliveryTimeMs).format(
                                "MMMM D",
                              )}
                            </div>
                            <div className="product-quantity">
                              Quantity: {each.quantity}
                            </div>
                            <button className="buy-again-button button-primary">
                              <img
                                className="buy-again-icon"
                                src="images/icons/buy-again.png"
                              />
                              <span
                                onClick={async () => {
                                  await axios.post("/api/cart-items/", {
                                    productId: each.productId,
                                    quantity: 1,
                                  });
                                }}
                                className="buy-again-message"
                              >
                                Add to Cart
                              </span>
                            </button>
                          </div>

                          <div className="product-actions">
                            <Link
                              to={`/tracking/${items.id}/${each.productId}`}
                            >
                              <button className="track-package-button button-secondary">
                                Track package
                              </button>
                            </Link>
                          </div>
                        </>
                      );
                    })}
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </>
  );
}
