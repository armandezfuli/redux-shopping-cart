import { useCartDispacth } from "../store/hooks"
import { addToCart } from "../store/cart-slice"

type ProductProps = {
    id: string
    title: string
    price: number
    image: string
}

function Product({ id, title, price, image }: ProductProps) {
    const dispatch = useCartDispacth()

    function handleAddToCart() {
        dispatch(addToCart({ title, price, id }))
    }

    return (
        <div className="product">
            <img src={image} />
            <div>
                <h3>{title}</h3>
                <p className="product-price">{price} تومان</p>
            </div>
            <p className="product-actions">
                <button onClick={handleAddToCart}>افزودن به سبد خرید</button>
            </p>
        </div>
    )
}

export default Product
