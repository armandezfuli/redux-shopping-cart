import { useCartSelector, useCartDispacth } from "../store/hooks"
import { type CartItem, addToCart, removeFromCart } from "../store/cart-slice"

function CartItems() {
    const cartItems = useCartSelector((state) => state.cart.items)
    const totalPrice = cartItems.reduce(
        (value, item) => value + item.price * item.qunatity,
        0
    )
    const dispacth = useCartDispacth()

    function handleAddToCart(item: CartItem) {
        dispacth(addToCart(item))
    }

    function handleRemoveFromCart(id: string) {
        dispacth(removeFromCart(id))
    }

    return (
        <div>
            {cartItems.length === 0 && <p>محصولی در سبد خرید وجود ندارد!</p>}
            <ul className="cart-items">
                {cartItems.map((item) => {
                    return (
                        <li key={item.id}>
                            <div>
                                <span>{item.title}</span>
                            </div>
                            <div className="cart-item-actions">
                                <button onClick={() => handleRemoveFromCart(item.id)}>
                                    -
                                </button>
                                <span>{item.qunatity}</span>
                                <button onClick={() => handleAddToCart(item)}>+</button>
                            </div>
                        </li>
                    )
                })}
            </ul>
            {cartItems.length > 0 && (
                <p className="cart-total-price">
                    مجموع<strong>{totalPrice}</strong> تومان
                </p>
            )}
        </div>
    )
}

export default CartItems
