import classes from './modal1.module.scss'
import { useState } from 'react'

export default function Modal1({onClose, children}){
    return(
        <>
            <div className={classes.mainContainer} onClick={onClose}>
                <div className={classes.container} onClick={(e) => e.stopPropagation()}>
                    {children}
                </div>
            </div>
        </>
    )
}