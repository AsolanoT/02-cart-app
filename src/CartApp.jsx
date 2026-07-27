import { Navbar } from "./components/Navbar";
import { CartRoutes } from "./routes/CartRoutes";
import { useItemsCart } from "./hooks/useItemsCart";

export const CartApp = () => {

    const { cartItems, handlerAddProductCart, handlerDeleteProductCart } = useItemsCart();

    return (
        <>
            <Navbar />

            <div className="container my-4">
                <CartRoutes
                    cartItems={cartItems}
                    handlerAddProductCart={handlerAddProductCart}
                    handlerDeleteProductCart={handlerDeleteProductCart}
                />

            </div>

        </>
    )
}