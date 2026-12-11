import { useEffect, useState } from 'react'
import classes from './section5.module.scss'

export default function Section5(){
    const [menu, setMenu] = useState([]);
    const requestedTypes = new Set();
    
    useEffect(() => {
        const typesList = Array.from(requestedTypes);
        if (typesList.length === 0) return;
        fetch(`http://localhost:3000/api/menu?type=${encodeURIComponent(typesList.join(','))}`)
        .then(res => res.json())
        .then(data => setMenu(data));
    }, []);

    const renderByType = (targetType) => {
        requestedTypes.add(targetType); 
        return menu
            .filter(item => item.type === targetType)
            .map(item => (
                <div key={item.id} className={classes.menu}>
                    <div className={classes.top}>
                        <h3>{item.name}</h3>
                        <span className={classes.dots}></span>
                        <h3 className={classes.price}>{item.price}</h3>
                    </div>
                    <p>{item.description}</p>
                </div>
            ))
    }

    return(
        <>
            <section className={classes.section}>
                <div className={classes.container}>
                    <div className={classes.card}>
                        <div className={classes.cardCont}>
                            {renderByType('default')}
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}