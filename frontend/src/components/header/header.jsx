import classes from './header.module.scss';
import {NavLink, useLocation} from 'react-router-dom';
import { Photo } from '../../Photo';

export default function Header(){

    const location = useLocation();
    const active = ({isActive}) => `${classes.navlink} ${isActive ? classes.active : ''}`;

    return(
        <>
            <header>
                <nav>
                    <img src={Photo.exoticLogo} alt="" />
                    <div className={classes.pages}>
                        <NavLink to='/Home'>Home</NavLink>
                        <NavLink to='/Menu'>Our Menu</NavLink>
                        <NavLink to='/Gallery'>Gallery</NavLink>
                        <NavLink to='/AboutUs'>About Us</NavLink>
                        <NavLink to='/More'>More</NavLink>
                    </div>
                    <div className={classes.btns}>
                        <button className={classes.signIn}>Sign In</button>
                        <button className={classes.signUp}>Sign Up</button>
                    </div>
                </nav>
            </header>
        </>
    )
}

