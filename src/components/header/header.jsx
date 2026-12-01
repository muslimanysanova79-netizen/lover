import "./header.css"
import logo from "../../img/logo.svg"
import { NavLink } from 'react-router-dom'

function Header() {
  return (
    <div className="header">
      <div className="desktop">
        <div className="logo-block">
          <img src={logo} alt="logo" className="logo-img" />
        </div>

        <nav className="nav">
          <NavLink className='link'>О компании</NavLink>
          <NavLink className='link'>Товары</NavLink>
          <NavLink className='link'>Сертификаты</NavLink>
        </nav>
        <div className="b-right">
          <NavLink className='link' to='/cart'>Карзина</NavLink>
          <button>Сделать заказ</button>
        </div>

        <button className="header-btn">
          Сделать заказ
        </button>
      </div>
    </div>
  )
}

export default Header