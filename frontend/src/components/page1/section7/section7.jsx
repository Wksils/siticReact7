import { useState, useSyncExternalStore } from 'react';
import classes from './section7.module.scss'
import axios from 'axios';

export default function Section7(){

    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);
    const [loading, setLoading] = useState(false);
    const [book_name, setBook_name] = useState('');
    const [book_phone, setBook_phone] = useState('');
    const [book_persons, setBook_persons] = useState('');
    const [book_date, setBook_date] = useState('');
    const [book_time, setBook_time] = useState('');

    const bookSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setIsError(false);
        setLoading(true);

        try{
            const responce = await axios.post('http://localhost:3000/api/book_table', {
                name:book_name,
                phone_number:book_phone,
                persons:book_persons,
                date:book_date,
                time:book_time
            });

            setMessage(responce.data.message || 'Бронь добавлена успешно');
            setIsError(false);
            setBook_name('');
            setBook_phone('');
            setBook_persons('');
            setBook_date('');
            setBook_time('');
        }catch(error){
            setMessage(error.responce?.data?.error || 'Ошибка бронирования');
            setIsError(true);
        }finally{
            setLoading(false);
        }
    }

    return(
        <>
            <section className={classes.section}>
                <div className={classes.container}>
                    <div className={classes.left}>
                        <h4>Reservation</h4>
                        <h2>Fell Happiness by Making a Reservation</h2>
                        <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architectoerror sit voluptatem accusantium doloremque laudantium  ab illo inventore veritatis et quasi</p>
                    </div>
                        <div className={classes.right}>
                            <div className={classes.cont}>
                                <h3>Book Table</h3>
                                <form onSubmit={bookSubmit}>
                                    <input type="text" placeholder='Name' value={book_name} onChange={(e) => setBook_name(e.target.value)}/>
                                    <div>
                                        <input type="text" placeholder='Phone Number' value={book_phone} onChange={(e) => setBook_phone(e.target.value)}/>
                                        <select value={book_persons} onChange={(e) => setBook_persons(e.target.value)}>
                                            <option value="2">2 Person</option>
                                            <option value="3">3 Person</option>
                                            <option value="4">4 Person</option>
                                            <option value="5">5 Person</option>
                                        </select>
                                    </div>
                                    <div>
                                        <input type="date" placeholder='Date' value={book_date} onChange={(e) => setBook_date(e.target.value)}/>
                                        <select value={book_time} onChange={(e) => setBook_time(e.target.value)}>
                                            <option value="11:00 AM">11:00 AM</option>
                                            <option value="13:00 PM">13:00 PM</option>
                                            <option value="15:00 PM">15:00 PM</option>
                                            <option value="17:00 PM">17:00 PM</option>
                                            <option value="19:00 PM">19:00 PM</option>
                                        </select>
                                    </div>
                                    <button type='submit'>BOOK NOW</button>
                                </form>
                            </div>
                    </div>
                </div>
            </section>
        </>
    )
}