import { useEffect, useState } from 'react'
import classes from './section9.module.scss'

export default function Section9(){
    const [recipe, setRecipe] = useState([]);

    useEffect(() =>{
        fetch('http://localhost:3000/api/recipe')
        .then(res => res.json())
        .then(data => setRecipe(data))
    }, []);
    return(
        <>
            <section className={classes.section}>
                <div className={classes.container}>
                    <h4>Recipes</h4>
                    <h2>Tips & Tricks</h2>
                    <div className={classes.cards}>
                        {recipe.map((item) => (
                            <div key={item.id} className={classes.card}>
                                <img src={item.img} alt="" />
                                <div className={classes.info}>
                                    <h3>{item.name}</h3>
                                    <p>{item.description}</p>
                                    <div className={classes.profile}>
                                        <div className={classes.circle}></div>
                                        <p>by {item.first_name} {item.last_name}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}