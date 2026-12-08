
import { useState, useEffect, useRef } from "react";
import { useIntl, FormattedMessage } from "react-intl";

import "./Home.scss";
import Transitions from "../../Transition";

const Home = ({ handleLanguage, language }) => {
  const intl = useIntl();
  const [headerTyped, setHeaderTyped] = useState("");
  const handleLanguageRef = useRef(handleLanguage);

  handleLanguageRef.current = handleLanguage;

  useEffect(() => {
    handleLanguageRef.current(language, "home");

    const headerTexts = intl
      .formatMessage({ id: "home.header.types" })
      .split(" ");

    let headerTypesCounter = 0;
    let headerTextIndex = 0;
    let headerTextLength = 0;
    let headerText = "";

    const countdown = setInterval(() => {
      if (!headerTextLength) {
        headerTextLength = headerTexts[headerTextIndex].length;
      }

      const headerTextChar = Math.floor(headerTypesCounter / 4);

      if (headerTextChar > headerTextLength + 15) {
        headerTextIndex++;

        if (headerTextIndex >= headerTexts.length) {
          headerTextIndex = 0;
        }

        headerTextLength = 0;
        headerTypesCounter = 0;
      } else if (headerTextChar > headerTextLength + 10) {
        headerText = headerText.substring(0, headerText.length - 1);
        headerTypesCounter++;
      } else {
        headerText = headerTexts[headerTextIndex].substring(
          0,
          headerTextChar
        );
        headerTypesCounter++;
      }

      setHeaderTyped(headerText);
    }, 70);

    return () => {
      clearInterval(countdown);
    };
  }, [language, intl]);

  return (
    <main>
      <Transitions>
        <header className="home--header" aria-labelledby="main-title">
          <hgroup className="home--header--inside">
            <h1 className="display-4" id="main-title">
              Kamil Wyremski
            </h1>

            <h2 className="home--header--typed">
              {headerTyped}
              <span className="home--header--typed-cursor">|</span>
            </h2>

            <h3 className="display-1">
              <FormattedMessage
                id="home.header.text"
                values={{ breakingLine: <br /> }}
              />
            </h3>
          </hgroup>
        </header>

        <section
          className="container section"
          aria-labelledby="introduction-title"
        >
          <hgroup className="text-center">
            <h2 className="display-3" id="introduction-title">
              <FormattedMessage id="home.introduction.header" />
            </h2>

            <h3 className="display-1">
              <FormattedMessage
                id="home.introduction.subheader"
                values={{ breakingLine: <br /> }}
              />
            </h3>
          </hgroup>

          <div className="home--introduction--text">
            <FormattedMessage
              id="home.introduction.text"
              values={{
                p: (chunks) => <p key={chunks}>{chunks}</p>,
              }}
            />
          </div>
        </section>

        <section
          className="section home--about_me"
          aria-labelledby="about-me-title"
        >
          <hgroup className="container">
            <h2 className="display-3">Kamil Wyremski</h2>

            <h3 className="display-1" id="about-me-title">
              <FormattedMessage id="home.about_me.title" />
            </h3>

            <p>
              <FormattedMessage id="home.about_me.brand" />
            </p>

            <a
              href="https://www.credly.com/badges/2ce9f52a-5b5f-40b7-80f1-226f744a4f5d/email"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="https://images.credly.com/images/4d4693bb-530e-4bca-9327-de07f3aa2348/image.png"
                alt="Credly badge"
                className="home--certificate--image"
                loading="lazy"
                width="120"
                height="120"
              />
            </a>
          </hgroup>
        </section>

        <section className="background-light" aria-labelledby="skills-title">
          <div className="container section">
            <hgroup className="text-center content mb-2">
              <h2 className="display-3" id="skills-title">
                <FormattedMessage id="home.skills.title" />
              </h2>

              <p>
                <FormattedMessage id="home.skills.description" />
              </p>
            </hgroup>

            <div className="d-flex home--skills">
              <div className="home--skill animatable fadeInUp">
                <div className="home--skill--image"></div>
                <h3 className="display-1">
                  <FormattedMessage id="home.skills.1.title" />
                </h3>
                <p>
                  <FormattedMessage
                    id="home.skills.1.desc"
                    values={{
                      a: (chunks) => (
                        <a
                          href="http://blog.wyremski.pl/poprawne-wyswietlanie-strony/"
                          target="_blank"
                          title="Standard W3C"
                          rel="noopener noreferrer"
                          key={chunks}
                        >
                          {chunks}
                        </a>
                      ),
                    }}
                  />
                </p>
              </div>

              <div className="home--skill animatable fadeInUp">
                <div className="home--skill--image"></div>
                <h3 className="display-1">
                  <FormattedMessage id="home.skills.2.title" />
                </h3>
                <p>
                  <FormattedMessage
                    id="home.skills.2.desc"
                    values={{
                      a: (chunks) => (
                        <a
                          href="http://blog.wyremski.pl/optymalizacja-strony-www/"
                          target="_blank"
                          title="Strony www zgodne z SEO"
                          rel="noopener noreferrer"
                          key={chunks}
                        >
                          {chunks}
                        </a>
                      ),
                    }}
                  />
                </p>
              </div>

              <div className="home--skill animatable fadeInUp">
                <div className="home--skill--image"></div>
                <h3 className="display-1">
                  <FormattedMessage id="home.skills.3.title" />
                </h3>
                <p>
                  <FormattedMessage id="home.skills.3.desc" />
                </p>
              </div>

              <div className="home--skill animatable fadeInUp">
                <div className="home--skill--image"></div>
                <h3 className="display-1">
                  <FormattedMessage id="home.skills.4.title" />
                </h3>
                <p>
                  <FormattedMessage id="home.skills.4.desc" />
                </p>
              </div>

              <div className="home--skill animatable fadeInUp">
                <div className="home--skill--image"></div>
                <h3 className="display-1">
                  <FormattedMessage id="home.skills.5.title" />
                </h3>
                <p>
                  <FormattedMessage id="home.skills.5.desc" />
                </p>
              </div>

              <div className="home--skill animatable fadeInUp">
                <div className="home--skill--image"></div>
                <h4 className="display-1">
                  <FormattedMessage id="home.skills.6.title" />
                </h4>
                <p>
                  <FormattedMessage id="home.skills.6.desc" />
                </p>
              </div>

              <div className="home--skill animatable fadeInUp">
                <div className="home--skill--image"></div>
                <h3 className="display-1">
                  <FormattedMessage id="home.skills.7.title" />
                </h3>
                <p>
                  <FormattedMessage id="home.skills.7.desc" />
                </p>
              </div>

              <div className="home--skill animatable fadeInUp">
                <div className="home--skill--image"></div>
                <h3 className="display-1">
                  <FormattedMessage id="home.skills.8.title" />
                </h3>
                <p>
                  <FormattedMessage id="home.skills.8.desc" />
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          className="container section"
          aria-labelledby="technologies-title"
        >
          <hgroup className="text-center content mb-2">
            <h2 className="display-3" id="technologies-title">
              <FormattedMessage id="home.technologies.title" />
            </h2>

            <p>
              <FormattedMessage id="home.technologies.description" />
            </p>
          </hgroup>

          <div className="d-flex home--technologies">
            <div className="home--technologie animatable fadeInUp">
              <div className="home--technologie--image"></div>
              <h3 className="display-1">PHP</h3>
              <p>
                <FormattedMessage id="home.technologies.1.desc" />
              </p>
            </div>

            <div className="home--technologie animatable fadeInUp">
              <div className="home--technologie--image"></div>
              <h3 className="display-1">JavaScript</h3>
              <p>
                <FormattedMessage id="home.technologies.2.desc" />
              </p>
            </div>

            <div className="home--technologie animatable fadeInUp">
              <div className="home--technologie--image"></div>
              <h3 className="display-1">Symfony</h3>
              <p>
                <FormattedMessage
                  id="home.technologies.3.desc"
                  values={{
                    a: (chunks) => (
                      <a
                        href="http://blog.wyremski.pl/framework-symfony/"
                        title="Symfony framework"
                        target="_blank"
                        rel="noopener noreferrer"
                        key={chunks}
                      >
                        {chunks}
                      </a>
                    ),
                  }}
                />
              </p>
            </div>

            <div className="home--technologie animatable fadeInUp">
              <div className="home--technologie--image"></div>
              <h3 className="display-1">Wordpress</h3>
              <p>
                <FormattedMessage id="home.technologies.4.desc" />
              </p>
            </div>

            <div className="home--technologie animatable fadeInUp">
              <div className="home--technologie--image"></div>
              <h3 className="display-1">Svelte</h3>
              <p>
                <FormattedMessage id="home.technologies.5.desc" />
              </p>
            </div>

            <div className="home--technologie animatable fadeInUp">
              <div className="home--technologie--image"></div>
              <h3 className="display-1">Bootstrap</h3>
              <p>
                <FormattedMessage
                  id="home.technologies.6.desc"
                  values={{
                    a: (chunks) => (
                      <a
                        href="http://blog.wyremski.pl/framework-bootstrap/"
                        title="Bootstrap"
                        target="_blank"
                        rel="noopener noreferrer"
                        key={chunks}
                      >
                        {chunks}
                      </a>
                    ),
                  }}
                />
              </p>
            </div>

            <div className="home--technologie animatable fadeInUp">
              <div className="home--technologie--image"></div>
              <h3 className="display-1">VUE</h3>
              <p>
                <FormattedMessage id="home.technologies.7.desc" />
              </p>
            </div>

            <div className="home--technologie animatable fadeInUp">
              <div className="home--technologie--image"></div>
              <h3 className="display-1">Angular</h3>
              <p>
                <FormattedMessage id="home.technologies.8.desc" />
              </p>
            </div>

            <div className="home--technologie animatable fadeInUp">
              <div className="home--technologie--image"></div>
              <h3 className="display-1">HTML</h3>
              <p>
                <FormattedMessage id="home.technologies.9.desc" />
              </p>
            </div>

            <div className="home--technologie animatable fadeInUp">
              <div className="home--technologie--image"></div>
              <h3 className="display-1">CSS</h3>
              <p>
                <FormattedMessage id="home.technologies.10.desc" />
              </p>
            </div>

            <div className="home--technologie animatable fadeInUp">
              <div className="home--technologie--image"></div>
              <h3 className="display-1">Adobe Photoshop</h3>
              <p>
                <FormattedMessage id="home.technologies.11.desc" />
              </p>
            </div>

            <div className="home--technologie animatable fadeInUp">
              <div className="home--technologie--image"></div>
              <h3 className="display-1">NodeJS</h3>
              <p>
                <FormattedMessage id="home.technologies.12.desc" />
              </p>
            </div>

            <div className="home--technologie animatable fadeInUp">
              <div className="home--technologie--image"></div>
              <h3 className="display-1">React</h3>
              <p>
                <FormattedMessage id="home.technologies.13.desc" />
              </p>
            </div>

            <div className="home--technologie animatable fadeInUp">
              <div className="home--technologie--image"></div>
              <h3 className="display-1">Linux</h3>
              <p>
                <FormattedMessage id="home.technologies.14.desc" />
              </p>
            </div>

            <div className="home--technologie animatable fadeInUp">
              <div className="home--technologie--image"></div>
              <h3 className="display-1">MySQL</h3>
              <p>
                <FormattedMessage id="home.technologies.15.desc" />
              </p>
            </div>

            <div className="home--technologie animatable fadeInUp">
              <div className="home--technologie--image"></div>
              <h3 className="display-1">GIT</h3>
              <p>
                <FormattedMessage id="home.technologies.16.desc" />
              </p>
            </div>
          </div>
        </section>
      </Transitions>
    </main>
  );
};

export default Home;
