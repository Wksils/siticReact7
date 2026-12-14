import { useEffect, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import classes from './section8.module.scss'
import { Photo } from '../../../Photo';

export default function Section8(){
    const [review, setReview] =useState([]);

    useEffect(() => {
        fetch('http://localhost:3000/api/reviews')
        .then(res => res.json())
        .then(data => setReview(data))
    }, []);

    return(
        <>
            <section className={classes.section}>
                <div className={classes.container}>
                    <h4>Testimonials</h4>
                    <h2>Customer Reviews</h2>
                    <div className={classes.swiperCont}>
                        <Swiper navigation={true} modules={[Navigation]} className={classes.mySwiper}>
                        {review.map((item) =>(
                            <SwiperSlide key={item.id} className={classes.slide}>
                                <p>{item.text_review}</p>
                                <img src={Photo.kavichki} alt="" />
                                <h3>{item.first_name} {item.last_name}</h3>
                            </SwiperSlide>
                        ))}
                        </Swiper>
                    </div>
                </div>
            </section>
        </>
    )
}