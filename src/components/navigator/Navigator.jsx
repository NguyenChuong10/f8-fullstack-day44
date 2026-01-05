import { Link } from "react-router";

function Navigator() {
    return (
        <>
            <div className = "flex gap-5">
                <button className="w-25 h-10 bg-pink-100"><Link to="/login">refreshtoken</Link></button>
                <button className="w-25 h-10 bg-blue-100"><Link to="/hoc">hoc</Link></button>
                <button className="w-25 h-10 bg-green-100"><Link to="/renderprop">renderprops</Link></button>
                <button className="w-25 h-10 bg-green-100"><Link to="/prop-key">propkey</Link></button>
                <button className="w-25 h-10 bg-green-100"><Link to="/reset">reset</Link></button>
                <button className="w-25 h-10 bg-green-100"><Link to="/testerror">errorBoudary</Link></button>
                <button className="w-25 h-10 bg-green-100"><Link to="/sentry">Sentry</Link></button>

                

            </div>
        </>

    );
}

export default Navigator;