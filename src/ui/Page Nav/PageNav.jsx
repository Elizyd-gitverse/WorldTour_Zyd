import { NavLink } from "react-router-dom"
import Logo from "../../Component/Logo/Logo"
import style from "./PageNav.module.css"
import { useState } from "react"

export default function PageNav() {

    const [isOpen, setIsOpen] = useState(false)
  console.log(isOpen)
    return (
        <nav className={style.nav}>
            <Logo />
            <ul className={`${style.navlink} ${isOpen ? style.mobileMenu : "" }`}>
               <li><NavLink to="/product">Product</NavLink></li>  
               <li><NavLink to="/pricing">Pricing</NavLink></li>  
               <li><NavLink to="/login" className={style.ctaLink}>Login</NavLink></li>  
            </ul>  

            <div className={style.menuBtn} onClick={() => setIsOpen(open => !open)}>
                {/* Note we took class not ClassName cuz ion is not a react component its an normal HTML element */}
              {/* {isOpen ? 
              <ion-icon class={style.menuCloseBtn} 
              name="close"
              ></ion-icon> : 
              <ion-icon 
              class={style.menuOpenBtn} 
              name="menu-outline"></ion-icon>}  */}
               

               {isOpen ? <ion-icon class={style.icons} name="close"></ion-icon>:<ion-icon class={style.icons} name="menu-outline"></ion-icon>} 
            </div>
        </nav>
    )
}