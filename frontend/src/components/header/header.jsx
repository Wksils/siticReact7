import classes from './header.module.scss';
import {NavLink, useLocation} from 'react-router-dom';
import { Photo } from '../../Photo';
import { useState } from 'react';
import axios from 'axios';
import Modal1 from '../../modals/modal1/modal1';

export default function Header(){
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const [isError, setIsError] = useState(false);
    const [activeModal, setActiveModal] = useState(null);
    const [firstname, setFirstname] = useState('');
    const [lastname, setLastname] = useState('');
    const [phonenumber, setPhonenumber] = useState('');
    const [userLogin, setUserLogin] = useState('');
    const [userPassword, setUserPassword] =useState('');
    const [loginLogin, setLoginLogin] =useState('');
    const [loginPassword, setloginPassword] =useState('');
    const location = useLocation();
    const active = ({isActive}) => `${classes.navlink} ${isActive ? classes.active : ''}`;

    const handlSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setIsError(false);
        setLoading(true);

        try{
             const response = await axios.post('http://localhost:3000/api/auth/register', {
                first_name: firstname, 
                last_name: lastname,
                phone_number: phonenumber,
                login: userLogin,
                password: userPassword
             });

             setMessage(response.data.message || 'Регистрация успешна');
             setIsError(false);
             setFirstname('');
             setLastname('');
             setPhonenumber('');
             setUserLogin('');
             setUserPassword('');


        }catch(error){
            setMessage(error.response?.data?.error || 'ошибка регистрации');
            setIsError(true);
        }finally{
            setLoading(false);
        }
    }

    const handleLogin = async (e) => {
        e.preventDefault();
        setMessage('');
        setLoading(true);
        setIsError(false);

        try{
            const response = await axios.post('http://localhost:3000/api/auth/login', {
                login:loginLogin,
                password:loginPassword
            });

            const newToken = response.data.token;
            setFirstname(response.data.user);
            localStorage.setItem('token', 'newToken');

            setMessage('Успешный вход');
            setIsError(false);
            setLoginLogin('');
            setloginPassword('');

        }catch(error){
            setMessage(error.response?.data?.error || 'ошибка входа');
            setIsError(true)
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
                        <button className={classes.signIn} onClick={() => setActiveModal('register')}>Sign In</button>
                        <button className={classes.signUp} onClick={() => setActiveModal('login')}>Sign Up</button>

                        {activeModal === 'register' && (
                            <Modal1 className={classes.modal} onClose={() => setActiveModal(null)}>
                                <div className={classes.cont}>
                                    <img src={Photo.exoticLogo} alt="" />
                                    <form onSubmit={handlSubmit}>
                                        <div className={classes.fio}>
                                            <input type="text" placeholder='Имя' value={firstname} onChange={(e) => setFirstname(e.target.value)}/>
                                            <input type="text" placeholder='Фамилия' value={lastname} onChange={(e)=> setLastname(e.target.value)}/>
                                        </div>
                                        <input type="text" placeholder='Номер телефона' value={phonenumber} onChange={(e) => setPhonenumber(e.target.value)}/>
                                        <input type="text" placeholder='Логин' value={userLogin} onChange={(e) => setUserLogin(e.target.value)}/>
                                        <input type="password" placeholder='Пароль' value={userPassword} onChange={(e) => setUserPassword(e.target.value)}/>
                                        <button type='submit'>Зарегистрироваться</button>
                                    </form>
                                </div>
                            </Modal1>
                        )}

                        {activeModal === 'login' && (
                            <Modal1 className={classes.modal} onClose={() => setActiveModal(null)}>
                                <div className={classes.cont}>
                                    <img src={Photo.exoticLogo} alt="" />
                                    <form onSubmit={handleLogin} className={classes.formLogin}>
                                        <input type="text" placeholder='Логин' value={loginLogin} onChange={(e) => setLoginLogin(e.target.value)}/>
                                        <input type="password" placeholder='Пароль' value={loginPassword} onChange={(e) => setloginPassword(e.target.value)}/>
                                        <button type='submit'>Войти</button>
                                    </form>
                                </div>
                            </Modal1>
                        )}
                    </div>
                </nav>
            </header>
        </>
    )
}

