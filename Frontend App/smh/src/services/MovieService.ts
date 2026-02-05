const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

const MovieService = async (query: string) => {
    const response = await fetch(`${BASE_URL}/search.php?s=${query}`) ;
    if (!response.ok) throw new Error("API Error");
    const data = await response.json() ;
    return data.meals || [];
}

export default MovieService