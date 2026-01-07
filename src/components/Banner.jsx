import { Link } from "react-router-dom";
import { useState } from "react";

function Banner() {
    const [closeBanner, setCloseBanner] = useState(false);
    function toCloseBanner() {
        setCloseBanner(!closeBanner);
    }
    return (
            !closeBanner && (<div style={{backgroundColor: "#1B2C5F", color: "white"}}>
            <div style={{display: "flex", justifyContent: "space-between", marginLeft: "27%", padding: "12px", alignItems: "center"}}>
            <div style={{display: "flex", gap: "10px", alignItems: "center"}}>
                <div>Enjoy $110 off across 5 boxes — plus, your first box ships free!</div>
                <Link to="/" style={{backgroundColor: "#F75E26", color: "white", textDecoration: "none", padding: "7px", fontSize: "12px"}}>REDEEM OFFER</Link>
            </div>
            <div>
                <button onClick={toCloseBanner} style={{margin: "0 20px", textDecoration: "none", color: "#6b729e", background: "none", border: "none", outline: "none", cursor: "pointer"}}>X</button>
            </div>
            </div>
            </div>)
            )
}

export default Banner;