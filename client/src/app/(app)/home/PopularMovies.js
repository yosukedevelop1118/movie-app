'use client'

import { useEffect } from 'react'
import axios from 'axios'

const PopularMovies = () => {
    useEffect(() => {
        const fetchPopularMovies = async () => {
            try {
                const response = await axios.get('/api/getPopularMovies')
                console.log('人気映画データ:', response.data)
            } catch (err) {
                console.error(err)
            }
        }

        fetchPopularMovies()
    }, [])

    return null
}

export default PopularMovies