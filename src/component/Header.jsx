import React from 'react'

function Header () {
  return (
    <header>
        <div class="header_top">
            <div class="container">
                <div class="top_list">
                    <ul>
                    <li>
                        <a href="">+8809613821489</a>
                    </li>
                    <li>
                        <a href="">support@falaqfood.com</a>
                    </li>
                    </ul>
                    <div class="top_iconandtrack">
                    <div class="header_top_icon">
                    <i class="fa-brands fa-youtube"></i>
                    <i class="fa-brands fa-facebook-f"></i>
                  </div>
                  <a class="track" href="#">Track Your Order</a>
                    </div>
                </div>
            </div>
        </div>

        <nav>
            <div class="container">
                <div class="nav_wrapper">
                    <a href="#">
                    <img src="./images/logo.webp" alt="logo" />
                </a>
                <ul>
                    <li>
                        <a href="#">Shop</a>
                        <i class="fa-solid fa-chevron-down"></i>
                    </li>
                    <li>
                        <a href="#">About</a>
                    </li>
                    <li>
                        <a href="#">Blog</a>
                    </li>
                    <li>
                        <a href="#">Contact</a>
                    </li>
                </ul>
                <div class="search_box">
                    <input class="input" type="text" placeholder="Search for products" />
                    <button><i class="fa-solid fa-magnifying-glass"></i></button>
                </div>
                <div class="cart_icon">
                <i class="fa-solid fa-user"></i>
                <i class="fa-solid fa-cart-shopping"></i>
                <i class="fa-solid fa-dollar-sign"></i>
                </div>
                </div>
            </div>
        </nav>
     </header>
  )
}

export default Header;