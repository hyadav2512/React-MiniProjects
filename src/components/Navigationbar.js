 import { useState } from "react";
import "./navigationbar.css"

 const Navigationbar = ()=>{
    const [isOpen, setOpen] = useState(false);
    const [isHidden, setIsHidden] = useState(true);

    const handleClick = ()=>{
        console.log("handleclic")
        console.log(isOpen);
        setOpen((prev)=>!prev);
    }

    return(<>
        <nav> 
            <div>App Logo</div>
            <ul className= {isOpen ? "menu-open": "menu"}>
                <li>Home</li>
                <li>About</li>
                <li>Contact</li>
            </ul>

            <button className="hamburger" aria-label="Toggle navigation menu"
                aria-expanded={isOpen} onClick={handleClick}>
                <span></span>
                <span></span>
                <span></span>
            </button>
        </nav>
    </>)
}

export default Navigationbar;