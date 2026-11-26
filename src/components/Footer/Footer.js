
import React from "react";
import { useIntl, FormattedMessage } from "react-intl";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookSquare,
  faLinkedin,
  faXTwitter,
  faGithub,
  faHackerrank,
  faFreeCodeCamp,
  faStackOverflow,
} from "@fortawesome/free-brands-svg-icons";
import {
  faPenSquare,
  faShoppingBasket,
  faCode,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";

import "./Footer.scss";

const Footer = () => {
  const intl = useIntl();

  return (
    <>
      <footer className="footer">
        <div className="container d-flex">
          <div className="footer--top">
            <FormattedMessage
              id="footer.text"
              values={{
                p: (chunks) => <p key={chunks}>{chunks}</p>,
                a: (chunks) => (
                  <a
                    href="https://sklep.itworksbetter.net/"
                    title="IT Works Better"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    key={chunks}
                  >
                    {chunks}
                  </a>
                ),
              }}
            />
          </div>

          <div className="footer--top text-center">
            <p>
              <FontAwesomeIcon icon={faEnvelope} />{" "}
              <a
                href="mailto:kamil@wyremski.pl"
                title={intl.formatMessage({ id: "footer.write_to_me" })}
              >
                kamil@wyremski.pl
              </a>
            </p>

            <p>
              <a
                href="https://blog.wyremski.pl/polityka-prywatnosci/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FormattedMessage id="privacy_policy" />
              </a>
            </p>
          </div>

          <div className="footer--top text-center">
            <div
              itemScope
              itemType="http://schema.org/Organization"
              className="footer--social"
            >
              <link itemProp="url" href="https://wyremski.pl" />

              <a
                href="https://www.facebook.com/wyremskipl/"
                aria-label={intl.formatMessage({ id: "footer.facebook" })}
                target="_blank"
                rel="noopener noreferrer"
                itemProp="sameAs"
              >
                <FontAwesomeIcon icon={faFacebookSquare} />
              </a>

              <a
                href="https://linkedin.com/in/kamil-wyremski"
                aria-label={intl.formatMessage({ id: "footer.linkedin" })}
                target="_blank"
                rel="noopener noreferrer"
                itemProp="sameAs"
              >
                <FontAwesomeIcon icon={faLinkedin} />
              </a>

              <a
                href="https://github.com/kamilwyremski"
                aria-label={intl.formatMessage({ id: "footer.github" })}
                target="_blank"
                rel="noopener noreferrer"
                itemProp="sameAs"
              >
                <FontAwesomeIcon icon={faGithub} />
              </a>

              <a
                href="https://www.hackerrank.com/kamil_wyremski"
                aria-label={intl.formatMessage({ id: "footer.hackerrank" })}
                target="_blank"
                rel="noopener noreferrer"
                itemProp="sameAs"
              >
                <FontAwesomeIcon icon={faHackerrank} />
              </a>

              <a
                href="https://www.freecodecamp.org/kamil.wyremski"
                aria-label={intl.formatMessage({ id: "footer.freecodecamp" })}
                target="_blank"
                rel="publisher noopener noreferrer"
                itemProp="sameAs"
              >
                <FontAwesomeIcon icon={faFreeCodeCamp} />
              </a>

              <a
                href="https://www.codewars.com/users/kamilwyremski"
                aria-label={intl.formatMessage({ id: "footer.codewars" })}
                target="_blank"
                rel="noopener noreferrer"
                itemProp="sameAs"
              >
                <FontAwesomeIcon icon={faCode} />
              </a>

              <a
                href="https://stackoverflow.com/users/8337251/kamil-wyremski"
                aria-label={intl.formatMessage({ id: "footer.stackoverflow" })}
                target="_blank"
                rel="noopener noreferrer"
                itemProp="sameAs"
              >
                <FontAwesomeIcon icon={faStackOverflow} />
              </a>

              <a
                href="https://x.com/kamil_wyremski"
                aria-label={intl.formatMessage({ id: "footer.x" })}
                target="_blank"
                rel="noopener noreferrer"
                itemProp="sameAs"
              >
                <FontAwesomeIcon icon={faXTwitter} />
              </a>

              <a
                href="https://blog.wyremski.pl"
                aria-label={intl.formatMessage({ id: "footer.blog" })}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FontAwesomeIcon icon={faPenSquare} />
              </a>

              <a
                href="https://sklep.itworksbetter.net/"
                aria-label={intl.formatMessage({ id: "footer.shop" })}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FontAwesomeIcon icon={faShoppingBasket} />
              </a>
            </div>
          </div>
        </div>

        <div className="container text-center footer--bottom">
          <p>Copyright © 2013 - 2026 by Kamil Wyremski. All rights reserved</p>
        </div>
      </footer>
    </>
  );
};

export default Footer;
