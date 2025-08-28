import React from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/pagination"
import "swiper/css/navigation"
import { Pagination, Navigation } from "swiper/modules"
import Tarjetas from "@/componentes/Tarjetas"
import { SectionData } from "@/componentes/SectionData"  

export default function Carrusel() {
  return (
    <div className="w-full max-w-6xl mx-auto py-10">
      <Swiper
        slidesPerView={1}
        spaceBetween={20}
        pagination={{ clickable: true }}
        navigation={true}
        modules={[Pagination, Navigation]}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="rounded-2xl shadow-lg"
      >
        {SectionData.map((section, index) => (
          <SwiperSlide key={index}>
            <Tarjetas {...section} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}
