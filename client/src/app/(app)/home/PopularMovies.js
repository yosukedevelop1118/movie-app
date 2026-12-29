'use client'

import { useEffect, useState } from 'react'
import axios from 'axios'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import { Mousewheel, Navigation } from 'swiper/modules'
import 'swiper/css/navigation'
import { Card, CardContent, CardMedia, Typography } from '@mui/material'

const PopularMovies = () => {
  const [movies, setMovies] = useState([])

  useEffect(() => {
    const fetchPopularMovies = async () => {
      try {
        const response = await axios.get('/api/getPopularMovies')
        // console.log('人気映画データ:', response.data.results)
        setMovies(response.data.results);
        console.log(movies);
      } catch (err) {
        console.error(err)
      }
    }

    fetchPopularMovies()
  }, [])


  if (movies.length === 0) {
    return null
  }

  return (
    <div className="w-full min-w-0 overflow-hidden">
      <Swiper
        modules={[Mousewheel, Navigation]}
        navigation
        mousewheel
        grabCursor
        spaceBetween={16}
        slidesPerView={5}
        className="w-full"
        breakpoints={{
          320: {
            slidesPerView: 1,
            spaceBetween: 10,
          },
          480: {
            slidesPerView: 3,
            spaceBetween: 20,
          },
          640: {
            slidesPerView: 4,
            spaceBetween: 30,
          },
          768: {
            slidesPerView: 5,
            spaceBetween: 40,
          },
        }}
      >
        {movies.map(movie => (
          <SwiperSlide key={movie.id}>
            <Card>
              <CardMedia
                component="img"
                image={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                draggable={false}
                sx={{
                  aspectRatio: '2 / 3',
                  objectFit: 'cover',
                  userSelect: 'none',
                }}
              />
              <CardContent>
                <Typography variant="subtitle1" noWrap>
                  {movie.title}<br />
                  公開日：{movie.release_date}
                </Typography>
              </CardContent>
            </Card>
          </SwiperSlide>))}
      </Swiper>
    </div>
  )
}

export default PopularMovies