import classes from './footer.module.scss'
import { Photo } from '../../Photo'

export default function Footer(){
    return(
        <>
            <footer>
                <div className={classes.container}>
                    <div className={classes.top}>
                        <div className={text}>
                            <img src={Photo.logo2} alt="" />
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor Sed ut perspiciatis unde omnis iste </p>
                            <div className={classes.socialNetworks}>

                            </div>
                        </div>
                        <div>

                        </div>
                    </div>
                    <div className={classes.line}></div>
                    <div className={classes.niz}><p>Copyright Chasvi Co 2020, All right reserved.</p></div>
                </div>
            </footer>
        </>
    )
}