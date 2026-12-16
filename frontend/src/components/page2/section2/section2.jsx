import { useEffect, useState } from 'react'
import classes from './section2.module.scss'

export default function Section2(){
    const [special, setSpecial] = useState([]);

    useEffect(() => {
        fetch('http://localhost:3000/api/special')
        .then(res => res.json())
        .then(data => setSpecial(data))
    }, []);


    return(
        <>
            <section className={classes.section}>
                <div className={classes.container}>
                    <h4>Hot Promo</h4>
                    <h2>Special Offer on Sunday</h2>
                    <div className={classes.cards}>
                        {special.map((item) => (
                            <div key={item.id} className={classes.card}>
                                <img src={item.img} alt="" />
                                <div className={classes.sale}><p>50% off</p></div>
                                <p className={classes.name}>{item.name}</p>
                                <p className={classes.price}>{item.price}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}