import { useEffect, useState } from 'react'
import { calculateTotal, formatPrice } from '../services/productService';
import { useNavigate } from 'react-router-dom';

export const CartView = ({ handlerDelete, items }) => {
    const [total, setTotal] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        setTotal(calculateTotal(items));
        [items]
    });


    const onDeleteProductCart = (id) => {

        handlerDelete(id);
    }

    const onCatalog = () =>{
        navigate('/catalog')
    }
    return (
        <>
            <h3>Carrito de Compras</h3>
            <table className="table table-hover table-striped">
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Precio</th>
                        <th>Cantidad</th>
                        <th>Total</th>
                        <th>Eliminar</th>
                    </tr>
                </thead>
                <tbody>
                    {items.map(item => (
                        <tr key={item.product.id}>
                            <td>{item.product.name}</td>
                            <td>$ {formatPrice(item.product.price)}</td>
                            <td>{item.quantity}</td>
                            <td>$ {formatPrice(item.quantity * item.product.price)}</td>
                            <td>
                                <button
                                    className="btn btn-danger"
                                    onClick={() => onDeleteProductCart(item.product.id)}
                                >
                                    Eliminar
                                </button>
                            </td>
                        </tr>

                    ))}
                </tbody>
                <tfoot>
                    <tr>
                        <td colSpan="3" className="text-end fw-bold">Total</td>
                        <td colSpan="2" className="text-start fw-bold">$ {formatPrice(total)}</td>
                    </tr>
                </tfoot>
            </table>

            <button
                className="btn btn-success"
                onClick={onCatalog}>
                Segir comprando
            </button>
        </>
    )
}
