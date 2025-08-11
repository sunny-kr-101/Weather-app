import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import "./infobox.css";




export default function Infobox({ info }) {
    const hot_url = "https://media.istockphoto.com/id/1332108668/photo/heatwave-with-warm-thermometer-and-fire-global-warming-and-extreme-climate-environment.jpg?s=2048x2048&w=is&k=20&c=tawo8Vwz_NWaMkKsEY2ICVdhU82EOZZQpggPeotYABQ=";
    const cold_url = "https://images.unsplash.com/photo-1519944159858-806d435dc86b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const rainy_url = "https://images.unsplash.com/photo-1433863448220-78aaa064ff47?q=80&w=1631&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

    return (
        <div className="infobox">
            <div>
                <h1>Weather Info</h1>

                {/* ✅ Show only when data is available */}
                {info && info.city && (
                    <Card sx={{ maxWidth: 345 }}>
                        <CardMedia
                            sx={{ height: 140 }}
                            image={info.humidity > 80 ? rainy_url : info.temp > 15 ? hot_url : cold_url}
                            title="weather image"
                        />
                        <CardContent>
                            <Typography gutterBottom variant="h5" component="div">
                                {info.city}
                            </Typography>
                            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                <div>Temperature: {info.temp}&deg;</div>
                                <div>Humidity: {info.humidity}</div>
                                <div>Feels like: {info.feels_like}</div>
                                <div>Max Temp: {info.max_temp}&deg;</div>
                                <div>Min Temp: {info.min_temp}&deg;</div>
                                <div>Description: {info.description}</div>
                            </Typography>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    );
}
