import classes from './section4.module.scss'

export default function Section4(){
    return(
        <>
            <section className={classes.section}>
                <div className={classes.container}>
                    <div className={classes.left}>
                        <h4>Discover</h4>
                        <h2>Our Chef will Make You Satisfying</h2>
                        <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo </p>
                        <button>ORDER NOW</button>
                    </div>
                    <div className={classes.right}></div>
                </div>
            </section>
        </>
    )
}