import React, { useEffect } from 'react';
import { Col, Container, Row, Button } from "react-bootstrap";
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../auth/AuthProvider";
import {
  addToCart,
  decreaseQty,
  deleteProduct,
} from "../App/features/cart/cartSlice";

const Cart = () => {
  const { cartList = [] } = useSelector((state) => state.cart || { cartList: [] });
  const dispatch = useDispatch();

  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  const totalPrice = cartList.reduce(
    (price, item) => price + item.qty * item.price,
    0
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const proceedToCheckout = () => {
    if (!user) {
      // Not logged in → send to /login, then bounce to /checkout after success
      navigate("/login", { state: { from: { pathname: "/checkout" } } });
      return;
    }
    // Logged in → go straight to protected checkout page
    navigate("/checkout");
  };

  return (
    <section className="cart-items">
      <Container>
        <Row className="justify-content-center">
          <Col md={8}>
            {cartList.length === 0 && (
              <h1 className="no-items product">No items in cart</h1>
            )}

            {cartList.map((item) => {
              const productQty = item.price * item.qty;
              return (
                <div className="cart-list" key={item.id}>
                  <Row>
                    <Col className="image-holder" sm={4} md={3}>
                      <img src={item.imgUrl} alt={item.productName} />
                    </Col>

                    <Col sm={8} md={9}>
                      <Row className="cart-content justify-content-center">
                        <Col xs={12} sm={9} className="cart-details">
                          <h3>{item.productName}</h3>
                          <h4>
                            ${item.price}.00 × {item.qty}
                            <span> ${productQty}.00</span>
                          </h4>
                        </Col>

                        <Col xs={12} sm={3} className="cartControl">
                          <button
                            className="incCart"
                            onClick={() =>
                              dispatch(addToCart({ product: item, num: 1 }))
                            }
                          >
                            <i className="fa-solid fa-plus"></i>
                          </button>

                          <button
                            className="desCart"
                            onClick={() => dispatch(decreaseQty(item))}
                          >
                            <i className="fa-solid fa-minus"></i>
                          </button>
                        </Col>
                      </Row>
                    </Col>

                    <button
                      className="delete"
                      onClick={() => dispatch(deleteProduct(item))}
                    >
                      <ion-icon name="close"></ion-icon>
                    </button>
                  </Row>
                </div>
              );
            })}
          </Col>

          <Col md={4}>
            <div className="cart-total">
              <h2>Cart Summary</h2>
              <div className="d_flex">
                <h4>Total Price :</h4>
                <h3>${totalPrice}.00</h3>
              </div>

              <Button
                variant="dark"
                className="w-100 mt-3"
                onClick={proceedToCheckout}
                disabled={cartList.length === 0}
              >
                Proceed to Checkout
              </Button>

              {cartList.length === 0 && (
                <p className="text-muted mt-2" style={{ fontSize: 14 }}>
                  Add items to enable checkout.
                </p>
              )}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Cart;
