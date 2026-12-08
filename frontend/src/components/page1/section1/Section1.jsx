import classes from './section1.module.scss'
import {Photo} from '../../../Photo.js'
import Header from '../../header/header.jsx'

export default function Section1(){
    return(
        <>
            <section className={classes.section}>
                <Header/>
                <div className={classes.container}>
                    <div className={classes.left}>
                        <h4>Welcome to Exotica Indian Eats</h4>
                        <h1>The Authentic <br/> South Indian Food </h1>
                        <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium </p>
                        <button>KNOW MORE</button>
                    </div>
                    <div className={classes.right}>
                        <img src={Photo.mainfood} alt="" />
                    </div>
                </div>
            </section>
        </>
    )
}