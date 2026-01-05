
import React from "react";

function withLoading(WrappedComponent){
    console.log(WrappedComponent)
    return function LoadingComponent(props){
        const {isLoading , ...restProps} = props;

        if(isLoading){
            return <div> đang tải ... </div>;
        }
            return <WrappedComponent {...restProps}/>
        
    }
}

export default withLoading;