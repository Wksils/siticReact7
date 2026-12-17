import classes from './section2.module.scss'
import {Photo} from '../../../Photo.js'
import { useState } from 'react'
import axios from 'axios';

export default function Section2(){
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);
    const [loading, setLoading] = useState(false);
    const [form_name, setForm_name] = useState('');
    const [form_email, setForm_email] = useState('');
    const [form_phone, setForm_phone] = useState('');
    const [form_subject, setForm_subject] = useState('');
    const [form_message, setForm_message]= useState('');

    const handleForm =async (e) => {
        e.preventDefault();
        setMessage('');
        setIsError(false);
        setLoading(true);
        try{
            const response = await axios.post('http://localhost:3000/api/contact', {
                name: form_name,
                email: form_email,
                phone_number: form_phone,
                subject: form_subject,
                message: form_message
            });
            setMessage(response.data.message || 'Форма успешно отправлена')
            setForm_name('')
            setForm_email('')
            setForm_phone('')
            setForm_subject('')
            setForm_message('')
            setIsError(false)

        }catch(error){
            setMessage(error.response?.data?.error || 'Ошибка входа')
            setIsError(true);
        }finally{
            setLoading(false)
        }
    }

    return(
        <>
            <section className={classes.section}>
                <div className={classes.container}>
                    <div className={classes.left}>
                        <h4>Reach Us</h4>
                        <h2>Get in Touch with Us</h2>
                        <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt </p>
                        <div className={classes.info}>
                            <div className={classes.info_item}>
                                <img src={Photo.icon_phone} alt="" />
                                <div>
                                    <p className={classes.first}>+91 9515 889 944</p>
                                    <p className={classes.sec}>Telephone</p>
                                </div>
                            </div>
                            <div className={classes.info_item}>
                                <img src={Photo.icon_mail} alt="" />
                                <div>
                                    <p className={classes.first}>hello@exoticindiaeats.com</p>
                                    <p className={classes.sec}>Email</p>
                                </div>
                            </div>
                            <div className={classes.info_item}>
                                <img src={Photo.icon_location} alt="" />
                                <div>
                                    <p className={classes.first}>Braga St 28, Bandung, West Java</p>
                                    <p className={classes.sec}>Location</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={classes.right}>
                        <div className={classes.cont}>
                            <h3>Contact Form</h3>
                            <form onSubmit={handleForm}>
                                <div className={classes.main}>
                                    <input type="text" placeholder='Name' required value={form_name} onChange={(e) => setForm_name(e.target.value)}/>
                                    <input type="text" placeholder='Email' required value={form_email} onChange={(e) => setForm_email(e.target.value)}/>
                                    <div>
                                        <input type="text" placeholder='Phone number' required value={form_phone} onChange={(e) => setForm_phone(e.target.value)}/>
                                        <input type="text" placeholder='Subject' value={form_subject} onChange={(e) => setForm_subject(e.target.value)}/>
                                    </div>
                                    <input type="text" placeholder='Message...' className={classes.mes} required value={form_message} onChange={(e) => setForm_message(e.target.value)}/>
                                </div>
                                <button type='submit'>SUBMIT</button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}