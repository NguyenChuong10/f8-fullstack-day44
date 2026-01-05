import { useState } from "react";
import UseProductList from "./components/ProductList";
import UseProfileWithLoading from "./components/UserProfile";



function HOCDemo() {
    const [loadingUser , setLoadingUser] = useState(true);
    const [loadingProduct , setLoadingProduct] = useState(true);
    
    return(
        <div className=" mt-10 w-100 h-100 bg-emerald-300  rounded-md ">
            <h1 className="">Bài tập sử dụng HOC</h1>
            <div className="flex gap-3">
                <button className="w-25 h-10 bg-orange-300 rounded-md  " onClick = {() => setLoadingUser(!loadingUser) }> user </button>
                <button className="w-25 h-10 bg-orange-300 rounded-md " onClick = {() => setLoadingProduct(!loadingProduct)}> product </button>
            </div>
            <hr />
            <UseProfileWithLoading isLoading = {loadingUser}/>
            <UseProductList isLoading = {loadingProduct}/>
        </div>
    );
}
export default HOCDemo;