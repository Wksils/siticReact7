import classes from './footer.module.scss'
import { Photo } from '../../Photo'
import {NavLink} from 'react-router-dom'

export default function Footer(){
    return(
        <>
            <footer>
                <div className={classes.container}>
                    <div className={classes.top}>
                        <div className={classes.text}>
                            <img src={Photo.logo2} alt="" />
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor Sed ut perspiciatis unde omnis iste </p>
                            <div>
                                <img src={Photo.facebook} alt="" />
                                <img src={Photo.twitter} alt="" />
                                <img src={Photo.insta} alt="" />
                                <img src={Photo.ytube} alt="" />
                            </div>
                        </div>
                        <div className={classes.spiski}>
                            <div className={classes.spisok}>
                                <h3>Menu</h3>
                                <div className={classes.line}></div>
                                <ul>
                                    <li><NavLink to='/Home'>Home</NavLink></li>
                                    <li><NavLink to='/Menu'>Our Menu</NavLink></li>
                                    <li><NavLink to='/AboutUs'>About Us</NavLink></li>
                                    <li><NavLink to='/News'>News</NavLink></li>
                                </ul>
                            </div>
                            <div className={classes.spisok}>
                                <h3>Find Us</h3>
                                <div className={classes.line}></div>
                                <ul>
                                    <li>Manikonda, Hyderabad, </li>
                                    <li>Telangana, India, 500089 </li>
                                    <li>+91 9515889944</li>
                                    <li>design@chasvi.com</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className={classes.line}></div>
                    <div className={classes.niz}><p>Copyright Chasvi Co 2020, All right reserved.</p></div>
                </div>
            </footer>
        </>
    )
}