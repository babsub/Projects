import { useState } from "react";
import dayjs from "dayjs";
import { FormatCurrency } from "../../utils/formatcurrency";
import axios from "axios";
import { DeliveryOptions } from "./deliveryoption";

export function CheckoutDetails({ items, delivery, deliveryOption }) {
  const [saveQuantity, setSaveQuantity] = useState(0);
  const [display, setDisplay] = useState(false);

  return (
    <>
      <div key={items.productId} className="cart-item-container">
        <div className="delivery-date">
          Delivery date: {""}
          {delivery &&
            dayjs().add(delivery.deliveryDays, "days").format("dddd, MMMM D")}
        </div>

        <div className="cart-item-details-grid">
          <img className="product-image" src={items.product.image} />

          <div className="cart-item-details">
            <div className="product-name">{items.product.name}</div>
            <div className="product-price">
              {FormatCurrency(items.product.priceCents)}
            </div>
            <div className="product-quantity">
              <span>
                Quantity:{" "}
                <span className="quantity-label">{items.quantity}</span>
              </span>
              <span
                className="link-primary"
                style={{ display: display ? "initial" : "none" }}
              >
                <input
                  onChange={(e) => {
                    e.target.value > 0 && setSaveQuantity(e.target.value);
                  }}
                  style={{ width: "35px" }}
                  type="number"
                  value={saveQuantity}
                />
              </span>
              <span
                style={{ display: display ? "initial" : "none" }}
                onClick={async () => {
                  await axios.put(`/api/cart-items/${items.productId}`, {
                    quantity: Number(saveQuantity),
                  });
                }}
                className=" link-primary"
              >
                Save
              </span>
              <span
                style={{ display: display === false ? "initial" : "none" }}
                className="update-quantity-link link-primary"
                onClick={() => {
                  setDisplay(true);
                }}
              >
                Update
              </span>
              <span
                onClick={async () => {
                  await axios.delete(`/api/cart-items/${items.productId}`);
                }}
                className="delete-quantity-link link-primary"
              >
                Delete
              </span>
            </div>
          </div>

          <div className="delivery-options">
            <div className="delivery-options-title">
              Choose a delivery option:
            </div>
            {deliveryOption.map((option) => {
              return <DeliveryOptions items={items} option={option} />;
            })}
          </div>
        </div>
      </div>
    </>
  );
}
