import classes from './section3.module.scss'
import {Photo} from '../../../Photo.js'

export default function Section3(){
    return(
        <>
            <section className={classes.section}>
                <div className={classes.container}>
                    <div className={classes.rectangle}></div>
                    <div className={classes.dwa}>
                        <img src={Photo.kavichki} alt="" />
                        <div className={classes.info}>
                            <div className={classes.cont}>
                                <h4>Quotes</h4>
                                <h3>Our Founder</h3>
                                <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
                                <p className={classes.name}>Andrew Jonshon</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}