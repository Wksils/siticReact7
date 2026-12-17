import classes from './section4.module.scss'
import {Photo} from '../../../Photo.js'

export default function Section4(){
    return(
        <>
            <section className={classes.section}>
                <div className={classes.container}>
                    <div className={classes.left}>
                        <h4>Our Vision & Mission</h4>
                        <div className={classes.info}>
                            <div className={classes.info_item}>
                                <img src={Photo.icon_item1} alt="" />
                                <div>
                                    <h3>Delicious Cuisine</h3>
                                    <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium </p>
                                </div>
                            </div>
                            <div className={classes.info_item}>
                                <img src={Photo.icon_item2} alt="" />
                                <div>
                                    <h3>Fast Delivery</h3>
                                    <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium </p>
                                </div>
                            </div>
                            <div className={classes.info_item}>
                                <img src={Photo.icon_item3} alt="" />
                                <div>
                                    <h3>Professional Chef</h3>
                                    <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={classes.right}>
                        <div className={classes.video}></div>
                    </div>
                </div>
            </section>
        </>
    )
}