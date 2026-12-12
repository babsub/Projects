import "./checkoutheader.css";
import "./checkout.css";
import { useEffect, useState } from "react";
import axios from "axios";
import { CheckoutDetails } from "./checkoutdetails";
import { PaymentDetails } from "./paymentdetails";
import { CheckoutHeader } from "./checkoutheader";

export function Checkout({ cart }) {
  const [deliveryOption, setDeliveryOption] = useState([]);

  useEffect(() => {
    let fetchOption = async () => {
      let getOption = await axios.get("/api/delivery-options");
      setDeliveryOption(getOption.data);
    };
    fetchOption();
  }, []);

  return (
    <>
      <title>Checkout</title>
      <CheckoutHeader cart={cart} />
      <link
        rel="shortcut icon"
        href="orders-favicon.png"
        type="image/x-icon"
      />
      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
          <div className="order-summary">
            {cart.map((items) => {
              const delivery = deliveryOption.find((item) => {
                return items.deliveryOptionId === item.id;
              });

              return (
                <CheckoutDetails
                  items={items}
                  delivery={delivery}
                  deliveryOption={deliveryOption}
                />
              );
            })}
          </div>
          <PaymentDetails cart={cart} />
        </div>
      </div>
    </>
  );
}
