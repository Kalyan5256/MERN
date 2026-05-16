async function getweather(){
    let API_KEY = a44ad12547848bd92c3320a3b51c52b5

    const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=visakhapatnam&appid=${API_KEY}`
    )

    const data = await response.json() //javascript object notation

    console.log(data)


}

getweather()