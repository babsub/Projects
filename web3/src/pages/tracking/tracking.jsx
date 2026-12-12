import { Link, useParams } from "react-router";
import { Header } from "../../components/header";
import "./tracking.css";
import { useEffect, useState } from "react";
import axios from "axios";
import dayjs from "dayjs";

export function Tracking({ cart }) {
  const { trackingId, productId } = useParams();
  const [order, setOrder] = useState(null);
  useEffect(() => {
    let eachorder = async () => {
      let fetchorder = await axios.get(
        `/api/orders/${trackingId}?expand=products`,
      );
      setOrder(fetchorder.data);
    };
    eachorder();
  }, []);
  if (!order) {
    return null;
  }
  let each = order.products.find((items) => {
    return items.productId === productId;
  });
  let today = dayjs().valueOf();
  let presentorder = today - order.orderTimeMs;
  let presentdef = each.estimatedDeliveryTimeMs - order.orderTimeMs;
  let percent = (presentorder / presentdef) * 100;
  let boundry = percent > 100 ? (percent = 100) : percent;
  return (
    <>
      <title>Tracking</title>

      <Header cart={cart} />
      <link
        rel="shortcut icon"
        href="tracking-favicon.png"
        type="image/x-icon"
      />

      <div key={each.productId} className="tracking-page">
        <div className="order-tracking">
          <Link className="back-to-orders-link link-primary" to={"/orders"}>
            View all orders
          </Link>

          <div className="delivery-date">
            Arriving on {dayjs(each.estimatedDeliveryTimeMs).format("MMMM D")}
          </div>

          <div className="product-info">{each.product.name}</div>

          <div className="product-info">Quantity:{each.quantity}</div>

          <img className="product-image" src={each.product.image} />

          <div className="progress-labels-container">
            <div className="progress-label">Preparing</div>
            <div className="progress-label current-status">Shipped</div>
            <div className="progress-label">Delivered</div>
          </div>

          <div className="progress-bar-container">
            <div
              style={{ width: `${boundry}%` }}
              className="progress-bar"
            ></div>
          </div>
        </div>
      </div>
    </>
  );
}
