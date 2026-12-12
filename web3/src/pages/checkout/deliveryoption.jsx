import axios from "axios";
import dayjs from "dayjs";
import { FormatCurrency } from "../../utils/formatcurrency";

export function DeliveryOptions({ items, option }) {
  console.log(items.deliveryOptionId)
  return (
    <div key={option.id} className="delivery-option">
      <input
        type="radio"
        checked={option.id === items.deliveryOptionId ? "checked" : ""}
        onChange={() => {
          axios.put(`/api/cart-items/${items.productId}`, {
            deliveryOptionId: option.id,
          });
        }}
        
        className="delivery-option-input"
        name={`delivery-option-${items.productId}`}
      />
      <div>
        <div className="delivery-option-date">
          {dayjs().add(option.deliveryDays, "days").format("dddd, MMMM D")}
        </div>
        <div className="delivery-option-price">
          {option.priceCents === 0
            ? "FREE Shipping"
            : `${FormatCurrency(option.priceCents)} - Shipping`}
        </div>
      </div>
    </div>
  );
}
