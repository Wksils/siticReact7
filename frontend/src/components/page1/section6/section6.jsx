import { useEffect, useState } from 'react'
import classes from './section6.module.scss'

export default function Section6(){
    const [open, setOpen] = useState(null);
    const [menu, setMenu] = useState([]);

    const togle = (n) => setOpen(open === n ? null : n);
    const itemClass = (n) => (open === n ? `${classes.menu_item} ${classes['menu_item_open']}` : classes.menu_item);

    useEffect(() => {
        fetch('http://localhost:3000/api/best_menu')
        .then(res => res.json())
        .then(menu => setMenu(menu))
    }, [])

    const groupedMenu = Object.values(
    menu.reduce((acc, el) => {
        if (!acc[el.name]) acc[el.name] = { ...el, id: el.id_menu || el.name, items: [] };
        if (el.item_name) acc[el.name].items.push(el);
        return acc;
    }, {}));
    const sortedMenu = [...groupedMenu].sort((a, b) => a.img.localeCompare(b.img));
    return(
        <>
            <section className={classes.section}>
                <div className={classes.container}>
                    <h4>Combo Offers</h4>
                    <h2>Best Recommendation Menu</h2>
                    <div className={classes.cards}>
                        {sortedMenu.map((item) => (
                            <div className={itemClass(item.id)} key={item.id}>
                                <img src={item.img} alt="" />
                                <button onClick={() => togle(item.id)} aria-expanded={open === item.id}>
                                    <span className={classes.line}></span>
                                    <h3>{item.name}</h3>
                                </button>
                                <div className={classes.more_menu_item}>
                                    <div className={classes.more_menu_item_inner}>
                                        <div className={classes.item_menu}>
                                        {item.items.map((sub, index) => (
                                            <p key={sub.id || index} className={classes.sub_item}>{sub.item_name}</p>
                                        ))}
                                        </div>
                                        <p><span>{item.price}</span> / person</p>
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