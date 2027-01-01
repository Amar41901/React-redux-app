import { useDispatch, useSelector } from "react-redux";
import { fetchName, products_json } from "./productSlice";

function Products(props) {
    const dispatch = useDispatch();
    const selectedProduct = useSelector((state) => state.product.selectedProduct);
    console.log("Selected product from store:", selectedProduct);;

    return (
        <div>
            <h1>Product Slice data:</h1>
            <p>
                Name of product:{" "}
                {selectedProduct ? selectedProduct.product_name : "None selected"}
            </p>
            {
                products_json.map(product => (
                    <div key={product.id}>
                        <h3 key={product.id}>{product.stock}</h3>
                        <p key={product.id}>₹ {product.status}</p>
                        <button onClick={() => dispatch(fetchName(product.product_id))}>Show name</button>
                    </div>
                ))
            }
        </div>
    );
}

export default Products;