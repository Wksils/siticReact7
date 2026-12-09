import classes from './header.module.scss';
import {NavLink, useLocation} from 'react-router-dom';
import { Photo } from '../../Photo';
import { useState } from 'react';
import Modal1 from '../../modals/modal1/modal1';

export default function Header(){
    const [message, setMessge] = useState('');
    const [loading, setLoading] = useState(false);
    const [isError, setIsError] = useState(false);
    const [activeModal, setActiveModal] = useState(null);
    const location = useLocation();
    const active = ({isActive}) => `${classes.navlink} ${isActive ? classes.active : ''}`;

    const handlSubmit = async (e) => {
        e.preventDefault();
        setMessge('');
        setLoading(true);

        try{
            

        }catch(error){
            setMessge(error.response?.data?.error || 'ошибка входа');
            setIsError(true);
        }finally{
            setLoading(false);
        }
    }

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
                        <button className={classes.signIn} onClick={() => setActiveModal('login')}>Sign In</button>
                        <button className={classes.signUp}>Sign Up</button>

                        {activeModal === 'login' && (
                            <Modal1 className={classes.modal} onClose={() => setActiveModal(null)}>
                                <div className={classes.cont}>
                                    <img src={Photo.exoticLogo} alt="" />
                                    
                                </div>
                            </Modal1>
                        )}
                    </div>
                </nav>
            </header>
        </>
    )
}

