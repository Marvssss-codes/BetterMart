import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Form, Button, InputGroup, Spinner, Row, Col } from "react-bootstrap";
import { toast } from "react-toastify";
import { supabase } from "../utils/supabaseClient";
import "./auth.css";

const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export default function Signup() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail]     = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  const emailValid = isEmail(email);
  const pwValid = password.length >= 6;
  const nameValid = fullName.trim().length >= 2;
  const formValid = nameValid && emailValid && pwValid;

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!formValid) return;
    setBusy(true);

    // Save Full Name to user_metadata at signup
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: window.location.origin,
        data: { full_name: fullName },
      },
    });

    setBusy(false);
    if (error) {
      toast.error(error.message || "Unable to create account.");
      return;
    }
    toast.success("Account created! Check your email to verify.");
    setTimeout(() => navigate("/login"), 1000);
  };

  const signInWithProvider = async (provider) => {
    // Be sure to enable Google/Facebook in Supabase → Auth → Providers
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: { redirectTo: window.location.origin },
    });
    if (error) toast.error(error.message);
  };

  return (
    <div className="auth-wrap">
      <div>
        <div className="auth-card">
          <h3 className="auth-title">Sign up with us</h3>
          <div className="auth-subtle mb-3">
            <small>
              Already have an account? <Link to="/login">Login</Link>
            </small>
          </div>

          <Form onSubmit={onSubmit} noValidate>
            <Form.Group className="mb-3" controlId="signupFullName">
              <Form.Label>Full Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="e.g. David Goliath"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                isInvalid={fullName.length > 0 && !nameValid}
                required
              />
              <Form.Control.Feedback type="invalid">
                Please enter your full name.
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3" controlId="signupEmail">
              <Form.Label>Email Address</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                isInvalid={email.length > 0 && !emailValid}
                required
              />
              <Form.Control.Feedback type="invalid">
                Enter a valid email.
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-2" controlId="signupPassword">
              <Form.Label>Password</Form.Label>
              <InputGroup>
                <Form.Control
                  type={showPw ? "text" : "password"}
                  placeholder="Create your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  isInvalid={password.length > 0 && !pwValid}
                  required
                />
                <Button
                  variant="outline-secondary"
                  type="button"
                  onClick={() => setShowPw((s) => !s)}
                >
                  {showPw ? "Hide" : "Show"}
                </Button>
                <Form.Control.Feedback type="invalid">
                  Minimum 6 characters.
                </Form.Control.Feedback>
              </InputGroup>
            </Form.Group>

            <div className="d-grid mt-3">
              <Button
                type="submit"
                className="auth-btn-primary"
                disabled={!formValid || busy}
              >
                {busy ? <Spinner animation="border" size="sm" /> : "Create Account"}
              </Button>
            </div>
          </Form>

          <div className="auth-divider mt-3">Or</div>

          <Row className="g-2">
            <Col xs={12} md={6}>
              <Button
                variant="outline-danger"
                className="w-100 oauth-btn"
                onClick={() => signInWithProvider("google")}
              >
                <span style={{ marginRight: 6 }}>🟠</span> Google
              </Button>
            </Col>
            <Col xs={12} md={6}>
              <Button
                variant="outline-primary"
                className="w-100 oauth-btn"
                onClick={() => signInWithProvider("facebook")}
              >
                <span style={{ marginRight: 6 }}>🔵</span> Facebook
              </Button>
            </Col>
          </Row>
        </div>
      </div>

      <div className="illustration">
        {/* Put any image at public/illustrations/auth-illustration.svg */}
        <img
          src="/illustrations/auth-illustration.svg"
          alt="Welcome illustration"
          onError={(e) => { e.currentTarget.style.display = 'none'; }}
        />
      </div>
    </div>
  );
}
