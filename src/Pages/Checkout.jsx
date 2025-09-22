import React, { useMemo, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Row, Col, Card, Form, Button, ListGroup, Spinner, Alert } from "react-bootstrap";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../auth/AuthProvider";
import { replaceCart } from "../App/features/cart/cartSlice";

export default function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { cartList = [] } = useSelector((s) => s.cart || { cartList: [] });

  // ----- derived pricing -----
  const subtotal = useMemo(
    () => cartList.reduce((sum, it) => sum + it.price * it.qty, 0),
    [cartList]
  );
  const shipping = subtotal === 0 ? 0 : subtotal >= 100 ? 0 : 8.0; // free shipping >= $100
  const taxRate = 0.05; // 5% VAT 
  const tax = +(subtotal * taxRate).toFixed(2);
  const total = +(subtotal + shipping + tax).toFixed(2);

  // ----- simple form state -----
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({
    fullName: user?.user_metadata?.full_name || "",
    phone: "",
    address: "",
    city: "",
    state: "",
    country: "",
    payment: "cod", // "cod" (cash on delivery) or "card" (disabled mock)
  });

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  // basic validation
  const formValid =
    form.fullName.trim().length >= 2 &&
    form.phone.trim().length >= 6 &&
    form.address.trim().length >= 4 &&
    form.city.trim().length >= 2 &&
    form.state.trim().length >= 2 &&
    form.country.trim().length >= 2;

  const emailVerified = !!user?.email_confirmed_at;

  const placeOrder = async (e) => {
    e.preventDefault();
    if (!formValid) return;

    if (!emailVerified) {
      toast.error("Please verify your email before placing an order.");
      return;
    }
    if (cartList.length === 0) {
      toast.info("Your cart is empty.");
      return;
    }

    try {
      setBusy(true);

      // simulate processing…
      await new Promise((r) => setTimeout(r, 900));

      // persist a lightweight mock order locally
      const order = {
        id: "ORD-" + Math.random().toString(36).slice(2, 8).toUpperCase(),
        userId: user?.id || "guest",
        email: user?.email || "",
        createdAt: new Date().toISOString(),
        items: cartList.map(({ id, productName, price, qty, imgUrl }) => ({
          id,
          name: productName,
          price,
          qty,
          imgUrl,
        })),
        pricing: { subtotal, shipping, tax, total },
        shipping: form,
        status: "PLACED",
      };
      const existing = JSON.parse(localStorage.getItem("bettermart:orders") || "[]");
      existing.push(order);
      localStorage.setItem("bettermart:orders", JSON.stringify(existing));

      // clear cart via our reducer
      dispatch(replaceCart([]));

      toast.success(`Order placed! #${order.id}`);
      navigate("/"); // or navigate("/orders/" + order.id) if you make an Orders page later
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong placing your order.");
    } finally {
      setBusy(false);
    }
  };

  if (cartList.length === 0) {
    return (
      <div style={{ maxWidth: 720, margin: "40px auto", padding: 16 }}>
        <Alert variant="info" className="mb-3">
          Your cart is empty.
        </Alert>
        <Link to="/shop" className="btn btn-dark">Go to Shop</Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 1100, margin: "40px auto", padding: "0 16px" }}>
      <Row className="g-4">
        {/* Left: shipping & payment */}
        <Col md={7} lg={8}>
          <Card className="shadow-sm">
            <Card.Body>
              <Card.Title className="mb-3">Shipping Details</Card.Title>
              {!emailVerified && (
                <Alert variant="warning">
                  Your email ({user?.email}) is <strong>not verified</strong>. Please verify to complete checkout.
                </Alert>
              )}

              <Form onSubmit={placeOrder} noValidate>
                <Row className="g-3">
                  <Col md={12}>
                    <Form.Group controlId="fullName">
                      <Form.Label>Full Name</Form.Label>
                      <Form.Control
                        name="fullName"
                        value={form.fullName}
                        onChange={onChange}
                        placeholder="e.g. David Goliath"
                        isInvalid={form.fullName.length > 0 && form.fullName.trim().length < 2}
                        required
                      />
                      <Form.Control.Feedback type="invalid">
                        Enter your full name.
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group controlId="phone">
                      <Form.Label>Phone</Form.Label>
                      <Form.Control
                        name="phone"
                        value={form.phone}
                        onChange={onChange}
                        placeholder="+234 801 234 5678"
                        isInvalid={form.phone.length > 0 && form.phone.trim().length < 6}
                        required
                      />
                      <Form.Control.Feedback type="invalid">
                        Enter a valid phone number.
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group controlId="country">
                      <Form.Label>Country</Form.Label>
                      <Form.Control
                        name="country"
                        value={form.country}
                        onChange={onChange}
                        placeholder="Country"
                        isInvalid={form.country.length > 0 && form.country.trim().length < 2}
                        required
                      />
                      <Form.Control.Feedback type="invalid">
                        Enter your country.
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>

                  <Col md={12}>
                    <Form.Group controlId="address">
                      <Form.Label>Address</Form.Label>
                      <Form.Control
                        name="address"
                        value={form.address}
                        onChange={onChange}
                        placeholder="Street, building, apartment"
                        isInvalid={form.address.length > 0 && form.address.trim().length < 4}
                        required
                      />
                      <Form.Control.Feedback type="invalid">
                        Enter your address.
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group controlId="city">
                      <Form.Label>City</Form.Label>
                      <Form.Control
                        name="city"
                        value={form.city}
                        onChange={onChange}
                        placeholder="City"
                        isInvalid={form.city.length > 0 && form.city.trim().length < 2}
                        required
                      />
                      <Form.Control.Feedback type="invalid">
                        Enter your city.
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group controlId="state">
                      <Form.Label>State</Form.Label>
                      <Form.Control
                        name="state"
                        value={form.state}
                        onChange={onChange}
                        placeholder="State/Region"
                        isInvalid={form.state.length > 0 && form.state.trim().length < 2}
                        required
                      />
                      <Form.Control.Feedback type="invalid">
                        Enter your state.
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                </Row>

                <hr className="my-4" />

                <Card.Title className="mb-3">Payment</Card.Title>
                <Form.Check
                  type="radio"
                  id="pay-cod"
                  name="payment"
                  label="Pay on delivery"
                  value="cod"
                  checked={form.payment === "cod"}
                  onChange={onChange}
                  className="mb-2"
                />
                <Form.Check
                  type="radio"
                  id="pay-card"
                  name="payment"
                  label="Credit/Debit Card (coming soon)"
                  value="card"
                  disabled
                  onChange={onChange}
                />

                <div className="d-grid mt-4">
                  <Button
                    type="submit"
                    variant="dark"
                    disabled={!formValid || busy || !emailVerified}
                  >
                    {busy ? <Spinner animation="border" size="sm" /> : `Place Order • $${total.toFixed(2)}`}
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>

        {/* Right: order summary */}
        <Col md={5} lg={4}>
          <Card className="shadow-sm">
            <Card.Body>
              <Card.Title className="mb-3">Order Summary</Card.Title>

              <ListGroup variant="flush" className="mb-3">
                {cartList.map((it) => (
                  <ListGroup.Item key={it.id} className="d-flex align-items-center gap-3">
                    <img
                      src={it.imgUrl}
                      alt={it.productName}
                      style={{ width: 56, height: 56, objectFit: "cover", borderRadius: 8 }}
                    />
                    <div className="flex-grow-1">
                      <div className="fw-semibold">{it.productName}</div>
                      <small className="text-muted">
                        ${it.price}.00 × {it.qty}
                      </small>
                    </div>
                    <div className="fw-semibold">${(it.price * it.qty).toFixed(2)}</div>
                  </ListGroup.Item>
                ))}
              </ListGroup>

              <div className="d-flex justify-content-between">
                <span className="text-muted">Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between">
                <span className="text-muted">
                  Shipping {subtotal >= 100 ? "(FREE)" : ""}
                </span>
                <span>${shipping.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between">
                <span className="text-muted">Tax (5%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between fs-5 fw-bold">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </Card.Body>
          </Card>

          <div className="mt-3 text-center">
            <small className="text-muted">
              By placing your order you agree to Bettermart’s Terms & Conditions.
            </small>
          </div>
        </Col>
      </Row>
    </div>
  );
}
