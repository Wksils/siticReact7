import classes from './section5.module.scss'
import { Photo } from '../../../Photo'

export default function Section5(){
    return(
        <>
            <section className={classes.section}>
                <div className={classes.container}>
                    <img src={Photo.fb} alt="" />
                    <div></div>
                    <img src={Photo.tt} alt="" />
                    <div></div>
                    <img src={Photo.inst} alt="" />
                    <div></div>
                    <img src={Photo.yt} alt="" />
                    <div></div>
                    <img src={Photo.line} alt="" />
                </div>
            </section>
        </>
    )
}