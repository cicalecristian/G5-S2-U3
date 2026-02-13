import { useState } from "react"
import { Container, Card, Alert, Spinner, Button } from "react-bootstrap"
import { Link } from "react-router-dom"
import Navbar from "./Navbar"

function Home() {
  const [query, setQuery] = useState({ city: "", country: "" })
  const [weather, setWeather] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const apiKey = "27bc112bd85dc851f4b5f450deca9c0c"

  const handleSearch = async (e) => {
    e.preventDefault()
    const { city, country } = query
    if (!city || !country) return

    setLoading(true)
    setError(null)

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city},${country}&appid=${apiKey}&units=metric`,
      )
      if (!res.ok) throw new Error("City not found")
      const data = await res.json()
      console.log(data)

      setWeather(data)
    } catch (err) {
      setWeather(null)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Navbar query={query} setQuery={setQuery} onSearch={handleSearch} />

      <Container
        className="d-flex justify-content-center align-items-center flex-column px-2 px-md-4 py-4"
        style={{ minHeight: "80vh" }}
      >
        {loading && <Spinner animation="border" className="mb-3" />}
        {error && <Alert className="text-light bg-danger px-4">{error}</Alert>}

        {weather && (
          <Card
            className="text-center shadow rounded-5 w-100"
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
              <Card.Text className="d-flex flex-column gap-2 fw-semibold">
                <span>Temperature: {weather.main.temp}°C</span>
                <span>
                  Min: {weather.main.temp_min}°C, Max: {weather.main.temp_max}°C
                </span>
                <span>Humidity: {weather.main.humidity}%</span>
              </Card.Text>
              <Link to={`/details/${weather.name}`} state={{ weather }}>
                <Button variant="dark" className="mt-auto rounded-5">
                  View Details
                </Button>
              </Link>
            </Card.Body>
          </Card>
        )}
      </Container>
    </>
  )
}

export default Home
