var contactbtn= document.querySelector(".contactbtn")
var seccontact=document.querySelector("#contact")
var homebtn=document.querySelector(".homebtn")
var weather=document.querySelector("#weather")
var userPosition;
var cardtitle=document.querySelector(".card-title")
var today=document.querySelector("#today")
var Today=document.querySelector(".Today")
var tomorow=document.querySelector("#tomorow")
var Tomorow=document.querySelector(".Tomorow")
var dayAfter=document.querySelector("#dayAfter")
var DayAfter=document.querySelector(".DayAfter")
var search=document.querySelector(".search")
var tempToday=document.querySelector(".tempToday")
var maxTempTomorrow=document.querySelector(".maxTempTomorrow")
var minTempTomorrow=document.querySelector(".minTempTomorrow")
var maxTempdayAfter=document.querySelector(".maxTempdayAfter")
var minTempdayAfter=document.querySelector(".minTempdayAfter")
var custom=document.querySelector(".custom")
var custom2=document.querySelector(".custom2")
var custom3=document.querySelector(".custom3")
var icons=document.querySelector("#icons")
var icons2=document.querySelector("#icons-2")
var icons3=document.querySelector("#icons-3")
var wind=document.querySelector(".wind")
var winddir=document.querySelector(".winddir")
var rain=document.querySelector(".rain")
var date=document.querySelector(".date")





contactbtn.addEventListener("click",function(e){
seccontact.classList.remove("d-none")
contactbtn.classList.replace("a","home")
homebtn.classList.replace("home","a")
weather.classList.add("d-none")
})

homebtn.addEventListener("click",function(e){
    contactbtn.classList.replace("home","a")
    seccontact.classList.add("d-none")
    homebtn.classList.replace("a","home")
    weather.classList.remove("d-none")
})

async function getweather(){
    var wea= await fetch
    (`https://api.weatherapi.com/v1/forecast.json?key=1c436eb333974670b4a151744252507&q=london&days=1`)
        wea= await wea.json()
        
        const rawDate=wea.forecast.forecastday[0].date
        var todayOP=new Date(rawDate)
        
        Today.innerHTML=todayOP.toLocaleString('en-us',{weekday:'long'})
        date.innerHTML=todayOP.getDate()+" "+todayOP.toLocaleString('en-us',{month:'long'})
        const temp_c=wea.current.temp_c;
        const cond=wea.current.condition.text;
        const ico=wea.current.condition.icon;
        const wind_dir=wea.current.wind_dir;
        const wind_kph=wea.current.wind_kph;
        const humidity=wea.current.humidity;
        
        cardtitle.innerHTML="London"
        tempToday.innerHTML=`${temp_c} °C`
        icons.src="https:"+ico
        custom.innerHTML=`${cond}`
        rain.innerHTML=`${humidity} %`
        wind.innerHTML=`${wind_kph} km/h`
        winddir.innerHTML=`${wind_dir}`
    }
    getweather()



navigator.geolocation.getCurrentPosition(
        position=>{
            console.log(position)
            const latitude=position.coords.latitude
            console.log("latitude:"+latitude)
            const longitude=position.coords.longitude
            console.log("longitude:"+longitude)
            userPosition=position
           tomorow.classList.remove("d-none")
           dayAfter.classList.remove("d-none")

            async function futureweather(){
                var weathe= await fetch (`https://api.weatherapi.com/v1/forecast.json?key=1c436eb333974670b4a151744252507&q=${latitude},${longitude}&days=3`)
                    weathe= await weathe.json()
                    console.log(weathe)
                    ///////////////////////////////////////////////////////////////
              
              var rawDate=weathe.forecast.forecastday[0].date
              var todayOP=new Date(rawDate)
              var days=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday",]
               var TodayName=days[todayOP.getDay()]
                console.log(TodayName)
                 Today.innerHTML=`${TodayName}`
                 date.innerHTML=todayOP.getDate()+" "+todayOP.toLocaleString('en-us',{month:'long'})
                const place=weathe.location.name;
                const temp_c=weathe.current.temp_c;
                const cond=weathe.current.condition.text;
                const ico=weathe.current.condition.icon;
                const wind_dir=weathe.current.wind_dir;
                const wind_kph=weathe.current.wind_kph;
                const humidity=weathe.current.humidity;
                cardtitle.innerHTML=`${place}`
                tempToday.innerHTML=`${temp_c} °C`
                custom.innerHTML=`${cond}`
                icons.src="https:"+ico
                rain.innerHTML=`${humidity} %`
                wind.innerHTML=`${wind_kph} km/h`
                winddir.innerHTML=`${wind_dir}`
                    /////////////////////////////////////////////////////////////// 
                    const ico1=weathe.forecast.forecastday[1].day.condition.icon;
                    const cond1=weathe.forecast.forecastday[1].day.condition.text;
                    const Maxtemp_c=weathe.forecast.forecastday[1].day.maxtemp_c;
                    const Mintemp_c=weathe.forecast.forecastday[1].day.mintemp_c;
                    var rawDate1=weathe.forecast.forecastday[1].date
                    var tomorowOP=new Date(rawDate1)
                    var days=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday",]
                    var TomorowName=days[tomorowOP.getDay()]
                      Tomorow.innerHTML=`${TomorowName}`
                   console.log(TomorowName)
                    icons2.src="https:"+ico1
                    custom2.innerHTML=`${cond1}`
                    maxTempTomorrow.innerHTML=`${Maxtemp_c} °C`
                    minTempTomorrow.innerHTML=`${Mintemp_c} °`
                // //////////////////////////////////////////////////////////////

                const ico2=weathe.forecast.forecastday[2].day.condition.icon;
                const cond2=weathe.forecast.forecastday[2].day.condition.text;
                const Maxtemp_c2=weathe.forecast.forecastday[2].day.maxtemp_c;
                const Mintemp_c2=weathe.forecast.forecastday[2].day.mintemp_c;
                var rawDate2=weathe.forecast.forecastday[2].date
                var dayAfterOP=new Date(rawDate2)
                var days=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday",]
                var dayAfterName=days[dayAfterOP.getDay()]
                DayAfter.innerHTML=`${dayAfterName}`
                icons3.src="https:"+ico2
                custom3.innerHTML=`${cond2}`
               maxTempdayAfter.innerHTML=`${Maxtemp_c2} °C`
                minTempdayAfter.innerHTML=`${Mintemp_c2} °`
                
                }
            futureweather()

        },
        error=>{
            console.error(error)
            userPosition=error
        },
        )

search.addEventListener("input",function(){
    tomorow.classList.remove("d-none")
    dayAfter.classList.remove("d-none")
    async function futureweather(){
        var weathe= await fetch (`https://api.weatherapi.com/v1/forecast.json?key=1c436eb333974670b4a151744252507&q=${search.value}&days=3`)
            weathe= await weathe.json()
            console.log(weathe)
            ///////////////////////////////////////////////////////////////
            const dat=weathe.forecast.forecastday[0].date
            var rawDate=weathe.forecast.forecastday[0].date
            var todayOP=new Date(rawDate)
            var days=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday",]
            var TodayName=days[todayOP.getDay()]
             console.log(TodayName)
                Today.innerHTML=`${TodayName}` 
            
        const place=weathe.location.name;
        const temp_c=weathe.current.temp_c;
        const cond=weathe.current.condition.text;
        const ico=weathe.current.condition.icon;
        const wind_dir=weathe.current.wind_dir;
        const wind_kph=weathe.current.wind_kph;
        const humidity=weathe.current.humidity;
        date.innerHTML=todayOP.getDate()+" "+todayOP.toLocaleString('en-us',{month:'long'})
        cardtitle.innerHTML=`${place}`
        tempToday.innerHTML=`${temp_c} °C`
        custom.innerHTML=`${cond}`
        icons.src="https:"+ico
        rain.innerHTML=`${humidity} %`
        wind.innerHTML=`${wind_kph} km/h`
        winddir.innerHTML=`${wind_dir}`
            /////////////////////////////////////////////////////////////// 
            const ico1=weathe.forecast.forecastday[1].day.condition.icon;
            const cond1=weathe.forecast.forecastday[1].day.condition.text;
            const Maxtemp_c=weathe.forecast.forecastday[1].day.maxtemp_c;
            const Mintemp_c=weathe.forecast.forecastday[1].day.mintemp_c;
            var rawDate1=weathe.forecast.forecastday[1].date
            var tomorowOP=new Date(rawDate1)
            var days=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday",]
            var TomorowName=days[tomorowOP.getDay()]
              Tomorow.innerHTML=`${TomorowName}`
            icons2.src="https:"+ico1
            custom2.innerHTML=`${cond1}`
            maxTempTomorrow.innerHTML=`${Maxtemp_c} °C`
            minTempTomorrow.innerHTML=`${Mintemp_c} °`
        // //////////////////////////////////////////////////////////////

        const ico2=weathe.forecast.forecastday[2].day.condition.icon;
        const cond2=weathe.forecast.forecastday[2].day.condition.text;
        const Maxtemp_c2=weathe.forecast.forecastday[2].day.maxtemp_c;
        const Mintemp_c2=weathe.forecast.forecastday[2].day.mintemp_c;
        var rawDate2=weathe.forecast.forecastday[2].date
        var dayAfterOP=new Date(rawDate2)
        var days=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday",]
        var dayAfterName=days[dayAfterOP.getDay()]
        DayAfter.innerHTML=`${dayAfterName}`
        icons3.src="https:"+ico2
        custom3.innerHTML=`${cond2}`
       maxTempdayAfter.innerHTML=`${Maxtemp_c2} °C`
        minTempdayAfter.innerHTML=`${Mintemp_c2} °`
        }
    futureweather()

})
       

