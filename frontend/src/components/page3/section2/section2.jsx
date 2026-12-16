import classes from './section2.module.scss'

export default function Section2(){
    return(
        <>
            <section className={classes.section}>
                <div className={classes.container}>
                    <div className={classes.title}>
                        <div>
                            <h4>About Us</h4>
                            <h2>High Service for All Customer</h2>
                        </div>
                        <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
                    </div>
                    <div className={classes.restaurant}></div>
                    <div className={classes.niz}>
                        <div>
                            <h3>8</h3>
                            <p>Years Experience</p>
                        </div>
                        <div>
                            <h3>50+</h3>
                            <p>Menu Dishes</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}