import React, { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { Form, Button, InputGroup, Spinner, Row, Col } from "react-bootstrap";
import { toast } from "react-toastify";
import { supabase } from "../utils/supabaseClient";
import "./auth.css";

const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [resending, setResending] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const emailValid = isEmail(email);
  const pwValid = password.length >= 6;
  const formValid = emailValid && pwValid;

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!formValid) return;
    setErr("");
    setBusy(true);

    const { error } = await supabase.auth.signInWithPassword({ email, password });

    setBusy(false);
    if (error) {
      setErr(error.message || "Unable to sign in.");
      toast.error(error.message || "Unable to sign in.");
      return;
    }
    toast.success("Signed in. Welcome back! 🎉");
    navigate(from, { replace: true });
  };

  const resendVerification = async () => {
    if (!emailValid) {
      toast.info("Enter a valid email first.");
      return;
    }
    setResending(true);
    const { error } = await supabase.auth.resend({
      type: "signup",
      email,
      options: { emailRedirectTo: window.location.origin },
    });
    setResending(false);
    if (error) toast.error(error.message);
    else toast.success("Verification email resent. Check your inbox.");
  };

  const emailNotConfirmed = /not confirmed/i.test(err);

  const signInWithProvider = async (provider) => {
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
          <h3 className="auth-title">Welcome back</h3>
          <div className="auth-subtle mb-3">
            <small>
              New here? <Link to="/signup">Create account</Link>
            </small>
          </div>

          <Form onSubmit={onSubmit} noValidate>
            <Form.Group className="mb-3" controlId="loginEmail">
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

            <Form.Group className="mb-2" controlId="loginPassword">
              <Form.Label>Password</Form.Label>
              <InputGroup>
                <Form.Control
                  type={showPw ? "text" : "password"}
                  placeholder="Your password"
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

            {err && (
              <div className="text-danger mb-2">
                {err}{" "}
                {emailNotConfirmed && (
                  <Button
                    size="sm"
                    variant="link"
                    className="p-0 ms-1 align-baseline"
                    onClick={resendVerification}
                    disabled={resending}
                  >
                    {resending ? "Resending..." : "Resend verification email"}
                  </Button>
                )}
              </div>
            )}

            <div className="d-grid mt-3">
              <Button
                type="submit"
                className="auth-btn-primary"
                disabled={!formValid || busy}
              >
                {busy ? <Spinner animation="border" size="sm" /> : "Sign in"}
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
        <img
          src="/illustrations/auth-illustration.svg"
          alt="Welcome illustration"
          onError={(e) => { e.currentTarget.style.display = 'none'; }}
        />
      </div>
    </div>
  );
}
