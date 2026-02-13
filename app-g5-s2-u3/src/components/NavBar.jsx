import { useState } from "react"
import {
  Container,
  Nav,
  Navbar,
  NavDropdown,
  Form,
  FormControl,
  Button,
} from "react-bootstrap"
import { Link } from "react-router-dom"

function NavBar({ query, setQuery, onSearch }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <Navbar
      expand="lg"
      expanded={expanded}
      className="shadow p-3 fs-5 mb-3"
      style={{
        background: "linear-gradient(to bottom right, rgba(255,255,255,0.4))",
        backdropFilter: "blur(10px)",
      }}
    >
      <Container>
        <Navbar.Toggle
          aria-controls="basic-navbar-nav"
          onClick={() => setExpanded(expanded ? false : "expanded")}
        />
        <Navbar.Collapse id="basic-navbar-nav" className=" gap-5">
          <Nav className="me-auto">
            <Link
              to="/"
              className="nav-link"
              onClick={() => setExpanded(false)}
            >
              Home
            </Link>
            <Link
              to="#"
              className="nav-link"
              onClick={() => setExpanded(false)}
            >
              News
            </Link>
            <NavDropdown title="Info" id="basic-nav-dropdown">
              <NavDropdown.Item href="#" onClick={() => setExpanded(false)}>
                Mobile App
              </NavDropdown.Item>
              <NavDropdown.Item href="#" onClick={() => setExpanded(false)}>
                Glossary
              </NavDropdown.Item>
              <NavDropdown.Item href="#" onClick={() => setExpanded(false)}>
                Terms of Service
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>

          <Form
            className="d-flex flex-column flex-md-row w-100 w-md-50 mx-auto"
            onSubmit={(e) => {
              onSearch(e)
              setExpanded(false)
            }}
          >
            <Form.Group className="mb-2 mb-md-0 me-md-2 w-100">
              <FormControl
                type="text"
                placeholder="City"
                id="city"
                name="city"
                value={query.city}
                onChange={(e) => setQuery({ ...query, city: e.target.value })}
              />
            </Form.Group>

            <Form.Group className="mb-2 mb-md-0 me-md-2 w-100">
              <FormControl
                type="text"
                placeholder="Country (ex. IT)"
                id="country"
                name="country"
                value={query.country}
                onChange={(e) =>
                  setQuery({ ...query, country: e.target.value })
                }
              />
            </Form.Group>

            <Button type="submit" variant="dark">
              Search
            </Button>
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default NavBar
