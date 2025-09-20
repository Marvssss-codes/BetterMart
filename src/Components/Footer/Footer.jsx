import "./style.css";
import {Col, Container, Row} from "react-bootstrap";

const Footer = () => {
    return(
        <footer>
            <Container>
            <Row className="footer-row">
                <Col md={3} sm={5} className='box'>
                <div className="logo">
                    <ion-icon name="bag"></ion-icon>
                    <h1>Bettermart</h1>
                </div>
                <p>Bettermart is your go-to online store for quality products at affordable prices. From Fashion and electronics to home essentials and groceries, we bring everything you need into one convenient platform. With fast delivery, secure payment options, and a commitment to customer satisfaction, we make online shopping a breeze.</p>
                </Col>
                <Col md={3} sm={5} className='box'>
                <h2>About Us</h2>
                <ul>
                    <li>Careers</li>
                    <li>Our Stores</li>
                    <li>Our Cares</li>
                    <li>Terms & Conditions</li>
                    <li>Privacy Policy</li>
                </ul>
                </Col>
                <Col md={3} sm={5} className='box'>
                <h2>Customer Care</h2>
                <ul>
                    <li>Help Center</li>
                    <li>How to Buy</li>
                    <li>Track Your Order</li>
                    <li>Coporate & Bulk Purchasing</li>
                    <li>Returns & Refunds</li>
                </ul>
                </Col>
                <Col md={3} sm={5} className='box'>
                <h2>Contact Us</h2>
                <ul>
                    <li>70 Abule Cole, Ikorodu, Lagos, Nigeria.</li>
                    <li>Email: bettermart@gmail.com</li>
                    <li>Phone: +1 1123 456 780</li>
                </ul>
                </Col>
            </Row>
            </Container>        
        </footer>
    )
}

export default Footer;