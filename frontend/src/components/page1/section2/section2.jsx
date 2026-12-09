import classes from './section2.module.scss'
import { Photo } from '../../../Photo'

export default function section2(){
    return(
        <>
            <section className={classes.section}>
                <div className={classes.container}>
                    <h4>Discover</h4>
                    <h2>Our Specialist Cuisine</h2>
                    <div className={classes.cards}>
                        <div className={classes.card}>
                            <img src={Photo.sect2Food1} alt="" />
                            <div>
                                <h3>Middle - East Food</h3>
                                <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, </p>
                            </div>
                        </div>
                        <div className={classes.card}>
                            <img src={Photo.sect2Food2} alt="" />
                            <div>
                                <h3>Korean Food</h3>
                                <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, </p>
                            </div>
                        </div>
                        <div className={classes.card}>
                            <img src={Photo.sect2Food3} alt="" />
                            <div>
                                <h3>Western Food</h3>
                                <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, </p>
                            </div>
                        </div>
                        <div className={classes.card}>
                            <img src={Photo.sect2Food4} alt="" />
                            <div>
                                <h3>Chinese Food</h3>
                                <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}