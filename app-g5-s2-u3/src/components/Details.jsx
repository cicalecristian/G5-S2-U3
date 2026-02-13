import { useState, useEffect } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { Container, Card, Spinner, Alert, Button } from "react-bootstrap"

function Details() {
  const location = useLocation()
  const navigate = useNavigate()
  const weather = location.state?.weather

  const [forecast, setForecast] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [forecastData, setForecastData] = useState(null)

  const apiKey = "27bc112bd85dc851f4b5f450deca9c0c"

  useEffect(() => {
    if (!weather) return

    const fetchForecast = async () => {
      setLoading(true)
      setError(null)

      try {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/forecast?q=${weather.name},${weather.sys.country}&appid=${apiKey}&units=metric`,
        )
        if (!res.ok) throw new Error("Forecast not found")

        const data = await res.json()
        setForecastData(data)
        console.log(data)

        const dailyForecast = []
        const seenDates = new Set()

        data.list.forEach((item) => {
          const date = new Date(item.dt * 1000)
          const day = date.getDay()
          if (!seenDates.has(day) && dailyForecast.length < 5) {
            seenDates.add(day)
            dailyForecast.push(item)
          }
        })

        setForecast(dailyForecast)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchForecast()
  }, [weather, apiKey])

  if (!weather)
    return (
      <Alert className="m-3 text-center">
        No data available. Return to home page.
      </Alert>
    )

  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

  return (
    <Container
      className="d-flex flex-column align-items-center justify-content-center px-2 px-md-4 py-4"
      style={{ minHeight: "100vh" }}
    >
      <Card
        className="text-center shadow rounded-5 mb-4 w-100"
        style={{
          maxWidth: "400px",
          background:
            "linear-gradient(to bottom right, rgba(255,255,255,0.75), rgba(255, 255, 255, 0.75))",
          backdropFilter: "blur(15px)",
        }}
      >
        <Card.Body className="d-flex flex-column gap-3">
          <Card.Title className="fs-4">
            {weather.name}, {weather.sys.country}
          </Card.Title>
          <Card.Subtitle className="mb-2 text-muted">
            {weather.weather[0].description}
          </Card.Subtitle>
          <Card.Text className="d-flex flex-column gap-2">
            <span>Temperature: {weather.main.temp}°C</span>
            <span>
              Min: {weather.main.temp_min}°C, Max: {weather.main.temp_max}°C
            </span>
            <span>Humidity: {weather.main.humidity}%</span>
          </Card.Text>
        </Card.Body>
      </Card>
      {loading && <Spinner animation="border" className="my-3" />}
      {error && <Alert className="text-light bg-danger px-4">{error}</Alert>}
      {forecast.length > 0 && (
        <Card
          className="text-center shadow rounded-5 mb-4 w-100"
          style={{
            maxWidth: "400px",
            background:
              "linear-gradient(to bottom right,  rgba(255,255,255,0.75), rgba(255, 255, 255, 0.75))",
            backdropFilter: "blur(15px)",
          }}
        >
          <Card.Body className="d-flex flex-column gap-2">
            <Card.Title className="fs-5">Next 5 Days</Card.Title>
            {forecast.map((item, index) => {
              const date = new Date(item.dt * 1000)
              const dayName = daysOfWeek[date.getDay()]
              return (
                <Card.Text key={index} className="mb-1">
                  <strong>{dayName}</strong>: {item.main.temp}°C,{" "}
                  {item.weather[0].description}
                </Card.Text>
              )
            })}
          </Card.Body>
        </Card>
      )}

      {forecastData?.city && (
        <Card
          className="text-center shadow rounded-5 mb-4 w-100"
          style={{
            maxWidth: "400px",
            background:
              "linear-gradient(to bottom right,  rgba(255,255,255,0.75), rgba(255, 255, 255, 0.75))",
            backdropFilter: "blur(15px)",
          }}
        >
          <Card.Body className="d-flex flex-column gap-2">
            <Card.Title className="fs-5">Additional details</Card.Title>
            <Card.Text className="d-flex flex-column gap-2">
              <span>
                <strong>Population:</strong> {forecastData.city.population}
              </span>
              <span>
                <strong>Lat:</strong> {forecastData.city.coord.lat}
              </span>
              <span>
                <strong>Lon:</strong> {forecastData.city.coord.lon}
              </span>
            </Card.Text>
          </Card.Body>
        </Card>
      )}

      <Button
        variant="dark"
        className="rounded-5 py-2 px-4 fw-semibold"
        onClick={() => navigate("/")}
      >
        Back
      </Button>
    </Container>
  )
}

export default Details
