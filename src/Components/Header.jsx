import logo from '../assets/logo-2.png';
import Search from '../assets/Search.png';
import cart from '../assets/cart.png';
export function Header(){
    return (
    <div className="Header">
      <div className="opt">
        <ul>
        <li>Bakery</li>
       <li className="pages">
        Pages 
    <ul className="dropdown">
        <li><a href="#Part9">About Us</a></li>
        <li><a href="#Part4">Landing</a></li>
        <li><a href="#Part5">Bakery Team</a></li>
        <li><a href="#Part7">Workshops Page</a></li>
    </ul>
</li>
        <li><a href="#Part6">Our Bread</a></li>
        <li><a href="#Part9">Contacts</a></li>
      </ul>
      </div>
      <div className="logo">
        <img src={logo} alt="logo" style={{ width: '250px', height: '50px' }}/>
        </div>
      <div className="search">
        <button onclick="#Search"><img src={Search} alt="search" style={{ width: '30px', height: '30px' }}/></button>
         <img src={cart} alt="cart" style={{ width: '30px', height: '30px' }}/>
      </div>
    </div>
  );
}
