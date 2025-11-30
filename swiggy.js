import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import Body from "./src/component/Body";
import Restaurant from "./src/component/Restaurant";
import RestMenu from "./src/component/RestMenu";
import SearchSpecificFood from "./src/component/SearchSpecificFood";
import AllCartHeader from "./src/component/AllCartHeader";
import { store } from "./src/component/Store/Store";
import { Provider } from "react-redux";
import CheckOut from "./src/component/CheckOut";


function App(){

    return (
        <>
        <Provider store={store}>
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<Body/>}></Route>
            <Route element={<AllCartHeader/>}>
                <Route path="/restaurant" element={<Restaurant/>}></Route>
                <Route path="/city/dehradun/:id" element={<RestMenu/>}></Route>
                <Route path="/city/dehradun/:id/search" element={<SearchSpecificFood/>}></Route>
            </Route>
            <Route path="/checkout" element={<CheckOut/>}></Route>
        </Routes>
        </BrowserRouter>
        </Provider>
        </>
    )
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);



// You need to first visit this URL in your browser:

// 👉 https://cors-anywhere.herokuapp.com/corsdemo

// Open the above link in your browser.

// Click the "Request temporary access" button.

// Then reload your React app and try again.