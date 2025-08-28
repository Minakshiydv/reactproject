import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import "./InfoBox.css";
import Typography from '@mui/material/Typography';


export default function InfoBox({info}) {
    const INIT_URL  = "https://images.unsplash.com/photo-1520038569969-98da7959fcbd?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTV8fGNsb3Vkc3xlbnwwfHwwfHx8MA%3D%3D";
  

     let COld_URL = "https://plus.unsplash.com/premium_photo-1736709473873-322949e5eaf8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y29sZCUyMGluJTIwY2l0eXxlbnwwfHwwfHx8MA%3D%3D";
      let HOT_URL = "https://media.istockphoto.com/id/1137759901/photo/summer-hot-weather-season-high-temperature-thermometer-with-city-view.webp?a=1&b=1&s=612x612&w=0&k=20&c=mTWF-uHN6hawvdK0rvqiWAYt5Y8E7u_i3N0XTlRRo_Q=";
      let RAIN_URL = "https://images.unsplash.com/photo-1610901342861-e472a8c248b5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHJhaW4lMjBpbiUyMGNpdHl8ZW58MHx8MHx8fDA%3D";
   
   
   return(<div className="InfoBox">
    
      <div className='cardCont'>
       <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image= {info.humidity >80 ? RAIN_URL : info.temp >15 ? HOT_URL : COld_URL } 
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
        </Typography>
        <Typography variant="body2" color = 'text.secondary' component={"span"} >
            <p>Temperature = {info.temp}&deg;C</p>
            <p>Humidity  = {info.humidity}</p>
            <p>Min Temp = {info.tempMin}&deg;C</p>
             <p>Max Temp = {info.tempMax}&deg;C</p>
             <p>The weather can be described as <i> <b>{info.weather} </b></i> and feels like = {info.feelsLike}&deg;C</p>
           
          
        </Typography>
      </CardContent>
      
    </Card>
    </div>
    </div>)

}