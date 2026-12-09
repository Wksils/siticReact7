import classes from './section3.module.scss'
import {NavLink} from 'react-router-dom'

export default function Section3(){
    return(
        <>
            <section className={classes.section}>
                <div className={classes.container}>
                    <div className={classes.aboutUs}>
                        <h4>About Us</h4>
                        <h2>Our Story Make History</h2>
                        <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto </p>
                        <NavLink to='/AboutUs'>Read More →</NavLink>
                    </div>
                </div>
            </section>
        </>
    )
}