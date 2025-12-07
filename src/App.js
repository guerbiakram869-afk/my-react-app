import React from 'react';
import { Navbar, Container, Card, Row, Col } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <>
      <div className="App">
        <Navbar bg="dark" expand="lg" sticky="top">
          <Container>
            <Navbar.Brand href="#home">My React App</Navbar.Brand>
          </Container>
        </Navbar>

        <Container className="mt-5">
          <h1 className="mb-4">Welcome to My React Bootstrap App</h1>

          <Row className="g-4">
            <Col md={4}>
              <Card>
                <Card.Body>
                  <Card.Title>Card 1</Card.Title>
                  <Card.Text>
                    This is the first card component. It showcases basic card functionality in react-bootstrap.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card>
                <Card.Body>
                  <Card.Title>Card 2</Card.Title>
                  <Card.Text>
                    This is the second card component. Cards are versatile and can hold various types of content.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card>
                <Card.Body>
                  <Card.Title>Card 3</Card.Title>
                  <Card.Text>
                    This is the third card component. You can customize cards with different styles and content.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
}

export default App;
