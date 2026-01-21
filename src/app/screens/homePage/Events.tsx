import React from "react";
import { Box, Container, Stack } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore, { Autoplay, Navigation, Pagination } from "swiper";
import StarIcon from "@mui/icons-material/Star";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// Initialize Swiper modules
SwiperCore.use([Autoplay, Navigation, Pagination]);

interface SneakerReview {
  img: string;
  name: string;
  role: string;
  desc: string;
  rating: number;
}

const sneakerReviews: SneakerReview[] = [
  {
    img: "/img/beauty-delicate-woman-smelling-spring-flowers (1).jpg",
    name: "Alexandra Rivera",
    role: "Verified Buyer",
    desc: "The comfort on these is next level. I've been wearing them for my daily runs and the cushioning is still as responsive as day one. Best drop of the year!",
    rating: 5,
  },
  {
    img: "/img/front-view-young-man-posing-indoors.jpg",
    name: "Jordan Smith",
    role: "Collector",
    desc: "Materials are premium. The leather quality on the toe box is insane. Definitely a must-have for any serious collector. Shipping was lightning fast too.",
    rating: 5,
  },
  {
    img: "/img/facebook-profile-picture-affects-chances-of-gettin_fr3n.jpg",
    name: "Oliver V.",
    role: "Streetwear Enthusiast",
    desc: "Great sneakers overall. The design is on-point, and they feel light on my feet. Only minor issue was a slight break-in period where they felt snug, but after a day it was fine.",
    rating: 4,
  },
    {
    img: "/img/happy-woman-pink-turtleneck.jpg",
    name: "Casey V.",
    role: "Streetwear Enthusiast",
    desc: "Absolutely love these sneakers! The breathable mesh keeps my feet cool, and the sole has perfect spring. I wear them for gym sessions and daily walks—very versatile.",
    rating: 4,
  },
];

export default function SneakerReviews() {
  return (
    <div className={"reviews-frame"}>
      <Container>
        <Stack className={"reviews-main"}>
          <Box className={"reviews-text"}>
            <h2 className={"category-title"}>
              REAL <span>FEEDBACK</span>
            </h2>
          </Box>

          <Swiper
            className={"reviews-info"}
            slidesPerView={"auto"}
            centeredSlides={true}
            spaceBetween={30}
            navigation={{
              nextEl: ".swiper-button-next",
              prevEl: ".swiper-button-prev",
            }}
            pagination={{
              el: ".swiper-pagination",
              clickable: true,
            }}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              320: { slidesPerView: 1, spaceBetween: 20 },
              768: { slidesPerView: "auto", spaceBetween: 30 }
            }}
          >
            {sneakerReviews.map((value, index) => {
              return (
                <SwiperSlide key={index} className={"reviews-info-frame"}>
                  <Box>
                    <Box className={"rating-stars"}>
                      {[...Array(5)].map((_, i) => (
                        <StarIcon 
                          key={i} 
                          style={{ color: i < value.rating ? "#ff4d00" : "#333" }} 
                        />
                      ))}
                    </Box>
                    <p className={"text-desc"}>{value.desc}</p>
                  </Box>
                  
                  <Box className={"review-user-info"}>
                    <img src={value.img} className={"reviews-img"} alt={value.name} />
                    <Box className={"user-details"}>
                      <p className={"user-name"}>{value.name}</p>
                      <p className={"user-role"}>{value.role}</p>
                    </Box>
                  </Box>
                </SwiperSlide>
              );
            })}
          </Swiper>

          <Box className={"prev-next-frame"}>
            <Box className={"swiper-button-prev"}>
              <img src={"/icons/back.png"} alt="prev" />
            </Box>
            <div className={"dot-frame-pagination swiper-pagination"}></div>
            <Box className={"swiper-button-next"}>
              <img src={"/icons/next.png"} alt="next" />
            </Box>
          </Box>
        </Stack>
      </Container>
    </div>
  );
}


