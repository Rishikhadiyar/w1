async function getWeather() {
    const city = document.getElementById("city-input").value
    // console.log(city)
    const apiKey="075567bb2fabc8792271755c67bc853a"
    const res=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric
    `)
    const data = await res.json()
    console.log(data)
   const resultbox = document.getElementsByClassName("weather-box")
   resultbox[0].style.display="block"
   document.getElementById("city").innerText=data.name
document.getElementById("temperature").innerText=data.main.temp
   document.getElementById("description").innerText=data.weather[0].description
   document.getElementById("icon").src=`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`
}