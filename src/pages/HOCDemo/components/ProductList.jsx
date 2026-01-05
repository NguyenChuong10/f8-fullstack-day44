import withLoading from "../../../hoc/withLoading";

function ProductList() {
    const products = ["Laptop" , "Điện thoại" , "Máy tính bảng"];
    return(
        <div>
            <h3>Danh sách sản phẩm</h3>
            <ul>
                {products.map((item , index )=> (
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </div>
    );
}
const UseProductList = withLoading(ProductList);
export default UseProductList ;