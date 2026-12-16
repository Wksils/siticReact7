import classes from './section1.module.scss'
import Header from '../../header/header'

export default function Section1({title}){
    return(
        <>
            <section className={classes.section}>
                <Header/>
                <div className={classes.container}>
                    <h1>{title}</h1>
                </div>
            </section>
        </>
    )
}