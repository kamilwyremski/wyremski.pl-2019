
import { useState, useEffect, useRef, useCallback } from "react";
import { useIntl, FormattedMessage } from "react-intl";
import ReCAPTCHA from "react-google-recaptcha";
import Preloader from "./../Preloader/Preloader.jsx";
import Transitions from "../../Transition";

import "./Contact.scss";

const Contact = ({ handleLanguage, language }) => {
  const intl = useIntl();
  const recaptchaRef = useRef(null);

  const [formData, setFormData] = useState({
    email: "",
    subject: "",
    message: "",
    rules: false,
  });

  const [alerts, setAlerts] = useState({
    alertEmail: false,
    alertSubject: false,
    alertMessage: false,
    alertRules: false,
    alertCaptcha: false,
  });

  const [verifyCaptcha, setVerifyCaptcha] = useState(false);
  const [messageSend, setMessageSend] = useState(false);
  const [messageNoSend, setMessageNoSend] = useState(false);
  const [showPreloader, setShowPreloader] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleLanguageRef = useRef(handleLanguage);

  handleLanguageRef.current = handleLanguage;

  useEffect(() => {
    handleLanguageRef.current(language, "contact");
    recaptchaRef.current?.execute();
  }, [language]);

  const validateEmail = (email) => {
    const re = /\S+@\S+\.\S+/;
    return re.test(email);
  };

  const verifyRecaptchaCallback = useCallback(async (recaptchaToken) => {
    if (!recaptchaToken) {
      setVerifyCaptcha(false);
      return;
    }

    try {
      const data = new FormData();
      data.append("recaptchaToken", recaptchaToken);

      const response = await fetch("/contact.php", {
        method: "POST",
        body: data,
      });

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      const result = await response.json();

      setVerifyCaptcha(Boolean(result.status));
      setAlerts((prev) => ({
        ...prev,
        alertCaptcha: false,
      }));
    } catch (error) {
      console.error("Error verifying reCAPTCHA:", error);
      setVerifyCaptcha(false);
    }
  }, []);

  const handleInputChange = (event) => {
    const { name, type, checked, value } = event.target;
    const inputValue = type === "checkbox" ? checked : value;

    setFormData((prev) => ({
      ...prev,
      [name]: inputValue,
    }));

    switch (name) {
      case "email":
        setAlerts((prev) => ({
          ...prev,
          alertEmail: !validateEmail(inputValue),
        }));
        break;

      case "subject":
        setAlerts((prev) => ({
          ...prev,
          alertSubject: !inputValue,
        }));
        break;

      case "message":
        setAlerts((prev) => ({
          ...prev,
          alertMessage: !inputValue,
        }));
        break;

      case "rules":
        setAlerts((prev) => ({
          ...prev,
          alertRules: !inputValue,
        }));
        break;

      default:
        break;
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (showPreloader) {
      return;
    }

    setAlerts({
      alertEmail: false,
      alertSubject: false,
      alertMessage: false,
      alertRules: false,
      alertCaptcha: false,
    });

    setMessageSend(false);
    setMessageNoSend(false);
    setErrorMessage("");

    const isEmailValid = validateEmail(formData.email);
    const isSubjectValid = Boolean(formData.subject.trim());
    const isMessageValid = Boolean(formData.message.trim());
    const isRulesAccepted = formData.rules;
    const isCaptchaVerified = verifyCaptcha;

    const newAlerts = {
      alertEmail: !isEmailValid,
      alertSubject: !isSubjectValid,
      alertMessage: !isMessageValid,
      alertRules: !isRulesAccepted,
      alertCaptcha: !isCaptchaVerified,
    };

    setAlerts(newAlerts);

    const isValid = Object.values(newAlerts).every((alert) => !alert);

    if (!isValid) {
      setShowPreloader(false);
      return;
    }

    setShowPreloader(true);

    try {
      const data = new FormData();
      data.append("email", formData.email);
      data.append("subject", formData.subject);
      data.append("message", formData.message);

      const response = await fetch("/contact.php", {
        method: "POST",
        body: data,
      });

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      const result = await response.json();

      if (result.status) {
        setMessageSend(true);

        setFormData({
          email: "",
          subject: "",
          message: "",
          rules: false,
        });

        setVerifyCaptcha(false);
        recaptchaRef.current?.reset();
        recaptchaRef.current?.execute();
      } else {
        setMessageNoSend(true);
      }
    } catch (error) {
      console.error("Error sending message:", error.message, error);

      setMessageNoSend(true);
      setErrorMessage(
        error.message || "An error occurred while sending the message"
      );
    } finally {
      setShowPreloader(false);
    }
  };

  return (
    <main style={{ minHeight: "100%" }}>
      <Transitions>
        <section className="contact" aria-labelledby="contact-title">
          <div className="container section">
            <div className="text-center">
              <h1 className="display-4" id="contact-title">
                <FormattedMessage id="contact.title" />
              </h1>

              <p>
                <FormattedMessage
                  id="contact.subtitle"
                  values={{
                    a: (chunks) => (
                      <a
                        href="mailto:kamil@wyremski.pl"
                        title={intl.formatMessage({
                          id: "footer.write_to_me",
                        })}
                        key={chunks}
                      >
                        {chunks}
                      </a>
                    ),
                  }}
                />
              </p>
            </div>

            <br />

            <form method="post" onSubmit={handleSubmit}>
              <input type="hidden" name="action" value="send_message" />

              <div className="row">
                <label htmlFor="contact--email" className="col-form-label">
                  <FormattedMessage id="contact.email" />
                </label>

                <div className="col">
                  <input
                    type="email"
                    className="form-control"
                    id="contact--email"
                    name="email"
                    placeholder="example@domain.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    aria-required="true"
                    aria-label={intl.formatMessage({ id: "contact.email" })}
                    aria-invalid={alerts.alertEmail}
                    aria-describedby="contact--alert--email"
                  />

                  <p
                    className={
                      alerts.alertEmail ? "invalid-feedback" : "d-none"
                    }
                    id="contact--alert--email"
                  >
                    <FormattedMessage id="contact.alertEmail" />
                  </p>

                  <p className="small">
                    <FormattedMessage id="contact.email.info" />
                  </p>
                </div>
              </div>

              <div className="row">
                <label htmlFor="contact--subject" className="col-form-label">
                  <FormattedMessage id="contact.subject" />
                </label>

                <div className="col">
                  <input
                    type="text"
                    className="form-control"
                    id="contact--subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    aria-required="true"
                    aria-label={intl.formatMessage({ id: "contact.subject" })}
                    aria-invalid={alerts.alertSubject}
                    aria-describedby="contact--alert--subject"
                  />

                  <p
                    className={
                      alerts.alertSubject ? "invalid-feedback" : "d-none"
                    }
                    id="contact--alert--subject"
                  >
                    <FormattedMessage id="contact.alertSubject" />
                  </p>
                </div>
              </div>

              <div className="row">
                <label htmlFor="contact--message" className="col-form-label">
                  <FormattedMessage id="contact.message" />
                </label>

                <div className="col">
                  <textarea
                    className="form-control"
                    rows="4"
                    name="message"
                    id="contact--message"
                    value={formData.message}
                    onChange={handleInputChange}
                    aria-required="true"
                    aria-label={intl.formatMessage({ id: "contact.message" })}
                    aria-invalid={alerts.alertMessage}
                    aria-describedby="contact--alert--message"
                  />

                  <p
                    className={
                      alerts.alertMessage ? "invalid-feedback" : "d-none"
                    }
                    id="contact--alert--message"
                  >
                    <FormattedMessage id="contact.alertMessage" />
                  </p>
                </div>
              </div>

              <div className="row">
                <div className="col-form-label"></div>

                <div className="col">
                  <p className="small">
                    This site is protected by reCAPTCHA and the Google{" "}
                    <a
                      href="https://policies.google.com/privacy"
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      title="reCAPTCHA Privacy Policy"
                    >
                      Privacy Policy
                    </a>{" "}
                    and{" "}
                    <a
                      href="https://policies.google.com/terms"
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      title="reCAPTCHA Terms of Service"
                    >
                      Terms of Service
                    </a>{" "}
                    apply.
                  </p>

                  <p
                    className={
                      alerts.alertCaptcha ? "invalid-feedback" : "d-none"
                    }
                  >
                    <FormattedMessage id="contact.alertCaptcha" />
                  </p>
                </div>
              </div>

              <div className="row">
                <div className="col-form-label"></div>

                <div className="col">
                  <label className="label-checkbox">
                    <input
                      type="checkbox"
                      name="rules"
                      checked={formData.rules}
                      onChange={handleInputChange}
                      aria-label={intl.formatMessage({
                        id: "contact.privacy",
                      })}
                      aria-invalid={alerts.alertRules}
                      aria-describedby="contact--alert--rules"
                    />

                    <span className="checkmark"></span>{" "}
                    <FormattedMessage id="contact.privacy" />{" "}
                    <a
                      href="https://blog.wyremski.pl/polityka-prywatnosci/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FormattedMessage id="contact.privacy.link" />
                    </a>
                  </label>

                  <p
                    className={
                      alerts.alertRules ? "invalid-feedback" : "d-none"
                    }
                    id="contact--alert--rules"
                  >
                    <FormattedMessage id="contact.alertRules" />
                  </p>
                </div>
              </div>

              <div className="row">
                <div className="col-form-label"></div>

                <div className="col">
                  <button
                    name="contact--submit"
                    type="submit"
                    className="btn btn-primary"
                    disabled={showPreloader}
                  >
                    <FormattedMessage id="contact.send" />
                  </button>

                  {showPreloader && <Preloader />}

                  <br />

                  <p
                    className={messageSend ? "alert-success" : "d-none"}
                    role="alert"
                  >
                    <FormattedMessage id="contact.messageSend" />
                  </p>

                  <p
                    className={messageNoSend ? "alert-danger" : "d-none"}
                    role="alert"
                  >
                    {errorMessage ? (
                      <>
                        <FormattedMessage id="contact.messageNoSend" />
                        <br />
                        <strong>{errorMessage}</strong>
                      </>
                    ) : (
                      <FormattedMessage id="contact.messageNoSend" />
                    )}
                  </p>
                </div>
              </div>

              <ReCAPTCHA
                ref={recaptchaRef}
                size="invisible"
                sitekey="6LdiG0AaAAAAAFnJHwh9T4Ns4QwkKmGBJEZonNdh"
                onChange={verifyRecaptchaCallback}
              />
            </form>
          </div>
        </section>
      </Transitions>
    </main>
  );
};

export default Contact;
