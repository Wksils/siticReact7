import classes from './section10.module.scss'

export default function Section10(){
    return(
        <>
            <section className={classes.section}>
                <div className={classes.container}>
                    <div className={classes.title}>
                        <h4>Newsletter</h4>
                        <h2>Subscribe Now ! </h2>
                    </div>  
                    <div className={classes.subscribe}>
                        <input type="text" placeholder='Your Email'/>
                        <button>SUBSCRIBE</button>
                    </div>
                </div>
            </section>
        </>
    )
}