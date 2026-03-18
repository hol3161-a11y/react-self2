import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';

import '../css/slide.css';



// import required modules
import { EffectCoverflow, Pagination } from 'swiper/modules';

function Slide() {
    return (
        <Swiper
            effect={'coverflow'}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={3}
            coverflowEffect={{
                rotate: 50,
                stretch: 0,
                depth: 100,
                modifier: 1,
                slideShadows: true,
            }}
            pagination={true}
            modules={[EffectCoverflow, Pagination]}
            className="mySwiper"
        >
            <SwiperSlide>
                <div className='box'>
                    <img src="../images/Rectangle 3.png" />
                    <div>
                        <p>Mountains</p>
                        <span>Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur ma.</span>
                    </div>
                </div>
            </SwiperSlide>
            <SwiperSlide>
                <div className='box'>
                    <img src="../images/Rectangle 1.png" />
                    <div>
                        <p>Beautiful Flowers</p>
                        <span>Lorem ipsum dolor sit amet consectetur. Purus ultrices etiam etiam amet volutpat nullam. Aliquam fringilla volutpat magna rhoncus tellus purus interdum. Quis adipiscing in rhoncus adipiscing dui suspendisse pulvinar. Mi diam egestas laoreet risus diam.</span>
                    </div>
                </div>
            </SwiperSlide>
            <SwiperSlide>
                <div className='box'>
                    <img src="../images/Rectangle 2.png" />
                    <div>
                        <p>Rivers</p>
                        <span>Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur ma</span>
                    </div>
                </div>
            </SwiperSlide>

        </Swiper >
    )
}

export default Slide