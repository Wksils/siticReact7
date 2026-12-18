import classes from './section3.module.scss'

export default function Section3(){
    return(
        <>
            <section className={classes.section}>
                <div className={classes.container}>
                    <div className={classes.open}>
                        <div className={classes.cont}>
                            <h4>Opening Hours</h4>
                            <div className={classes.time}>
                                <div>
                                    <h3>Monday</h3>
                                    <p>: 09.00 - 23.00</p>
                                </div>
                                <div>
                                    <h3>Tuesday</h3>
                                    <p>: 09.00 - 23.00</p>
                                </div>
                                <div>
                                    <h3>Wednesday</h3>
                                    <p>: 09.00 - 23.00</p>
                                </div>
                                <div>
                                    <h3>Thursday</h3>
                                    <p>: 09.00 - 23.00</p>
                                </div>
                                <div>
                                    <h3>Friday</h3>
                                    <p>: 09.00 - 23.00</p>
                                </div>
                                <div>
                                    <h3>Saturday</h3>
                                    <p>: 09.00 - 23.00</p>
                                </div>
                                <div>
                                    <h3>Sunday</h3>
                                    <span>Closed</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={classes.contRectangles}>
                        <div className={classes.rect1}></div>
                        <div className={classes.rect2}></div>
                    </div>
                    <div className={classes.rightRectangle}></div>
                </div>
            </section>
        </>
    )
}