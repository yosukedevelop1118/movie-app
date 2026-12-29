import axios from 'axios'

export async function GET() {
    try {
        const response = await axios.get(
            `https://api.themoviedb.org/3/movie/popular?api_key=${process.env.TMDB_API_KEY}&language=ja-JP`,
        )

        console.log('取得した結果は...', response.data)

        return Response.json(response.data)
    } catch (err) {
        console.error(err)

        return Response.json(
            { message: 'エラーが発生しました' },
            { status: 500 },
        )
    }
}