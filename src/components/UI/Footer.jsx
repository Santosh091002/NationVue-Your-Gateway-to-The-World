import footerData from '../../api/footerApi.json'
import { MdPlace } from "react-icons/md";
import { IoCallSharp } from "react-icons/io5";
import { TbMailPlus } from "react-icons/tb";
import { NavLink } from 'react-router-dom';

const Footer = () => {

  const Footericon ={
    MdPlace : <MdPlace/>,
    IoCallSharp : <IoCallSharp />,
    TbMailPlus : <TbMailPlus />
  }

  return (
   <footer >

      <div className='footer-section'>
      {footerData.map((item,index)=>{
        return(
          <div className="footer-contact" key={index}>
            <div className="icon">{Footericon[item.icon]}</div>
            <div className="footer-contact-text">
                <p>{item.title}</p>
                <p>{item.details}</p>
            </div>
          </div>
        )
      })}
      </div>
      
      <div className="copyright-area">
        <div className="container">
          <div className="grid grid-two-cols">
            <div className="copyright-text">
              <p>
                Copyright &copy; 2024, All Right Reserved
                <NavLink to="https://github.com/Santosh091002" target="_blank">
                  Santosh Naik
                </NavLink>
              </p>
            </div>

            <div className="footer-menu">
              <ul>
                <li>
                  <NavLink to="/">Home</NavLink>
                </li>

                <li>
                  <NavLink
                    to="https://www.instagram.com/santosh_naik_1787/"
                    target="_blank"
                  >
                    Social
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/contact">Contact</NavLink>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

   </footer>
  )
}

export default Footer



      