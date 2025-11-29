import { useState } from "react"
import Cart from "./Cart"
import { useCartSelector } from "../store/hooks"

function Navbar() {
    const [cartIsOpen, setCartIsOpen] = useState(false)
    const cartQuntity = useCartSelector((state) =>
        state.cart.items.reduce((value, item) => value + item.qunatity, 0)
    )

    function handleOpenCart() {
        setCartIsOpen(true)
    }
    function handleCloseCart() {
        setCartIsOpen(false)
    }

    return (
        <>
            {cartIsOpen && <Cart onClose={handleCloseCart} />}
            <div className="navbar">
                <button onClick={handleOpenCart}>سبد خرید ({cartQuntity})</button>
            </div>
        </>
    )
}

export default Navbar
