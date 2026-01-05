import {BrowserRouter as Router , Routes , Route} from "react-router";
import { lazy, Suspense } from "react";


import './App.css'
import Home from "./pages/Home";
import LoadingFallback from "./components/Loading/LoadingFallback";
import Navigator from "./components/navigator/Navigator"
import Sentry from "./pages/Sentry";

const Login = lazy(() => import("./pages/Auth/Login"));
const Register = lazy(() => import("./pages/Auth/Register"));
const PrivateRoutes = lazy(() => import("./components/PrivateRoutes"));
const HOCDemo = lazy(() => import("./pages/HOCDemo/index"));
const RenderPropsDemo = lazy(() => import("./pages/RenderPropsDemo"));
const Propkey = lazy(() => import("./pages/PropKey"));
const Reset = lazy(() => import("./pages/Counter"));
const TestError = lazy(() => import("./pages/TestError"));


function App() {
  return (
    <Router basename={import.meta.env.PROD ? "/f8-fullstack-day44" : ""}>
        <Navigator/>
        <Suspense fallback={<LoadingFallback />}>
        <Routes>
            <Route path="/register" element={<Register/>}></Route>
            <Route path="/hoc" element={<HOCDemo/>}></Route>
            <Route path="/renderprop" element={<RenderPropsDemo/>}></Route>
            <Route path="/prop-key" element={<Propkey/>}></Route>
            <Route path="/reset" element={<Reset/>}></Route>
            <Route path="/testerror" element={<TestError/>}></Route>
            <Route path="/sentry" element={<Sentry/>}></Route>

            
            <Route element= {<PrivateRoutes/>}></Route>
             <Route path="/" element={<Home/>}>
            </Route>
            <Route path="/login" element = {<Login/>}></Route>
        </Routes>
        </Suspense>
    </Router>
  )
}

export default App;
