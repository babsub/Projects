import { useEffect } from "react";
import { FormatCurrency } from "../../utils/formatcurrency";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";
import dayjs from "dayjs";

export function PaymentDetails({ cart }) {
  const [payment, setPayment] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    let fetchPayment = async () => {
      let getPayment = await axios.get("/api/payment-summary");
      setPayment(getPayment.data);
    };
    fetchPayment();
  }, [cart]);
  return (
    <div className="payment-summary">
      <div className="payment-summary-title">Payment Summary</div>

      <div className="payment-summary-row">
        <div>Items ({cart.length}):</div>
        <div className="payment-summary-money">
          {FormatCurrency(payment.productCostCents)}
        </div>
      </div>

      <div className="payment-summary-row">
        <div>Shipping &amp; handling:</div>
        <div className="payment-summary-money">
          {FormatCurrency(payment.shippingCostCents)}
        </div>
      </div>

      <div className="payment-summary-row subtotal-row">
        <div>Total before tax:</div>
        <div className="payment-summary-money">
          {FormatCurrency(payment.totalCostBeforeTaxCents)}
        </div>
      </div>

      <div className="payment-summary-row">
        <div>Estimated tax (10%):</div>
        <div className="payment-summary-money">
          {FormatCurrency(payment.taxCents)}
        </div>
      </div>

      <div className="payment-summary-row total-row">
        <div>Order total:</div>
        <div className="payment-summary-money">
          {FormatCurrency(payment.totalCostCents)}
        </div>
      </div>

      <button
        onClick={async () => {
          await axios.post("/api/orders");
          navigate("/orders");
        }}
        className="place-order-button button-primary"
      >
        Place your order
      </button>
    </div>
  );
}
