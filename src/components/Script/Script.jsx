
import { useState, useEffect, useRef, useMemo } from "react";
import { FormattedMessage, useIntl } from "react-intl";
import { useParams } from "react-router-dom";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import Transitions from "../../Transition";
import Error404 from "./../Error404/Error404";
import Preloader from "./../Preloader/Preloader.jsx";

import "./Script.scss";

const Script = ({ language, handleLanguage }) => {
  const intl = useIntl();
  const { script_slug } = useParams();

  const script_name = script_slug;

  const [script, setScript] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [lightboxIsOpen, setLightboxIsOpen] = useState(false);
  const [script_error404, setScriptError404] = useState(false);

  const handleLanguageRef = useRef(handleLanguage);

  handleLanguageRef.current = handleLanguage;

  useEffect(() => {
    let isMounted = true;

    fetch("/api/scripts/" + script_name + ".json")
      .then((response) => response.json())
      .then((data) => {
        if (!isMounted) return;

        const meta = {
          messages: data,
          title: data[language]["title"],
          script_name: script_name,
          description: data[language]["description"],
          image:
            "/upload/scripts/" +
            script_name +
            "/" +
            script_name +
            ".jpg",
          image_width: 450,
          image_height: 300,
          favicon: "/upload/scripts/" + script_name + "/favicon.png",
        };

        handleLanguageRef.current(language, "script", meta);
        setScript(data.data);
        window.scrollTo(0, 0);
      })
      .catch(() => {
        if (isMounted) {
          setScriptError404(true);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [script_name, language]);

  const images = useMemo(() => {
    if (!script) return [];

    return Array.from({ length: script.photos }, (_, index) => {
      const i = index + 1;

      return (
        "/upload/scripts/" +
        script_name +
        "/screenshots/" +
        i +
        ".jpg"
      );
    });
  }, [script, script_name]);

  const slides = useMemo(
    () =>
      images.map((src, index) => ({
        src,
        alt: script_name + " screenshot " + (index + 1),
      })),
    [images, script_name]
  );

  const functions = script
    ? Array.from({ length: script.functions }, (_, index) => {
      const i = index + 1;
      const functionDescription =
        intl.messages["script.function." + i] || "";

      const functionTitle = functionDescription.match(
        /<h3[^>]*>(.*?)<\/h3>/
      )?.[1] || "";

      return (
        <div className="functions" key={i}>
          <hgroup className="animatable fadeInUp">
            <img
              height="250"
              width="200"
              src={
                "/upload/scripts/" +
                script_name +
                "/f" +
                i +
                ".jpg"
              }
              alt={
                intl.formatMessage({ id: "script.functions" }) +
                " " +
                functionTitle
              }
              className="img"
              loading="lazy"
            />
            <FormattedMessage
              id={"script.function." + i}
              values={{
                h3: (chunks) => <h3 key={chunks}>{chunks}</h3>,
                p: (chunks) => <p key={chunks}>{chunks}</p>,
                strong: (chunks) => <strong key={chunks}>{chunks}</strong>,
              }}
            />
          </hgroup>
        </div>
      );
    })
    : [];

  const gallery = script
    ? Array.from({ length: script.photos }, (_, index) => {
      const i = index + 1;

      return (
        <button
          className="gallery--photo"
          aria-label={
            intl.formatMessage({ id: "script.gallery" }) +
            " " +
            script_name
          }
          key={i}
          onClick={() => {
            setPhotoIndex(i - 1);
            setLightboxIsOpen(true);
          }}
        >
          <div className="animatable fadeInUp">
            <img
              width={i < 2 ? 750 : i < 8 ? 370 : 245}
              height={i < 2 ? 427 : i < 8 ? 211 : 140}
              src={
                "/upload/scripts/" +
                script_name +
                "/screenshots/" +
                i +
                "_thumb.jpg"
              }
              alt={script_name + " screenshot " + i}
              className="img"
              loading="lazy"
            />
          </div>
        </button>
      );
    })
    : [];

  const list_domains = script?.list_domains
    ? script.list_domains.map((domain, index, arr) => {
      const isLast = index === arr.length - 1;

      return (
        <span key={index}>
          <a
            href={"http://" + domain}
            target="_blank"
            rel="nofollow noopener noreferrer"
          >
            {domain}
          </a>
          {!isLast && ", "}
        </span>
      );
    })
    : [];

  return (
    <main>
      {!script && !script_error404 && <Preloader />}

      {script && (
        <Transitions>
          <section className="script" aria-labelledby="script-title">
            <div className="script--up text-center">
              <hgroup className="script--up--middle">
                <h1 className="display-4" id="script-title">
                  <FormattedMessage id="script.header" />
                </h1>
                <h2 className="display-1">
                  <FormattedMessage id="script.subheader" />
                </h2>
                <img
                  src={"/upload/scripts/" + script_name + "/banner_top.png"}
                  alt={script_name}
                  width="994"
                  height="285"
                  className="img"
                />
              </hgroup>
            </div>

            <div className="section container">
              <hgroup className="script--up--bottom">
                <FormattedMessage
                  id="script.desc1"
                  values={{
                    h2: (chunks) => (
                      <h2 className="display-2" key={chunks}>
                        {chunks}
                      </h2>
                    ),
                    p: (chunks) => <p key={chunks}>{chunks}</p>,
                    strong: (chunks) => <strong key={chunks}>{chunks}</strong>,
                    breakingLine: <br />,
                  }}
                />
              </hgroup>
            </div>

            <div className="d-flex container text-center">
              <hgroup className="features">
                <img
                  height="100"
                  width="100"
                  src="/upload/scripts/clock.png"
                  alt="Clock"
                  className="img"
                  loading="lazy"
                />
                <FormattedMessage
                  id="script.feature.1"
                  values={{
                    h3: (chunks) => <h3 key={chunks}>{chunks}</h3>,
                    p: (chunks) => <p key={chunks}>{chunks}</p>,
                  }}
                />
              </hgroup>

              <hgroup className="features">
                <img
                  height="100"
                  width="100"
                  src="/upload/scripts/main-ok.png"
                  alt="OK"
                  className="img"
                  loading="lazy"
                />
                <FormattedMessage
                  id="script.feature.2"
                  values={{
                    h3: (chunks) => <h3 key={chunks}>{chunks}</h3>,
                    p: (chunks) => <p key={chunks}>{chunks}</p>,
                  }}
                />
              </hgroup>

              <hgroup className="features">
                <img
                  height="100"
                  width="100"
                  src="/upload/scripts/help.png"
                  alt="Help"
                  className="img"
                  loading="lazy"
                />
                <FormattedMessage
                  id="script.feature.3"
                  values={{
                    h3: (chunks) => <h3 key={chunks}>{chunks}</h3>,
                    p: (chunks) => <p key={chunks}>{chunks}</p>,
                  }}
                />
              </hgroup>
            </div>

            <br />

            <div className="text-center background-dark section">
              <h2 className="color-light display-3">
                <FormattedMessage id="script.functions" />
              </h2>
              <div className="container d-flex">{functions}</div>
            </div>

            <div className="container text-center section">
              <h2 className="display-3">
                <FormattedMessage id="script.requirements" />
              </h2>

              <div className="d-flex">
                <hgroup className="script--requirements">
                  <img
                    width="260"
                    height="200"
                    src="/upload/scripts/php8.png"
                    alt="Logo PHP"
                    className="img"
                    loading="lazy"
                  />
                  <h3>PHP</h3>
                  <p>
                    <FormattedMessage id="script.requirements.1" />
                  </p>
                </hgroup>

                <hgroup className="script--requirements">
                  <img
                    width="168"
                    height="200"
                    src="/upload/scripts/mysql.png"
                    alt="Logo MySQL"
                    className="img"
                    loading="lazy"
                  />
                  <h3>MySQL</h3>
                  <p>
                    <FormattedMessage id="script.requirements.2" />
                  </p>
                </hgroup>

                <hgroup className="script--requirements">
                  <img
                    width="188"
                    height="200"
                    src="/upload/scripts/crontab.png"
                    alt="Logo CronTab"
                    className="img"
                    loading="lazy"
                  />
                  <h3>CronTab</h3>
                  <p>
                    <FormattedMessage id="script.requirements.3" />
                  </p>
                </hgroup>
              </div>

              <p>
                <FormattedMessage
                  id="script.requirements_bottom"
                  values={{
                    strong: (chunks) => <strong key={chunks}>{chunks}</strong>,
                  }}
                />
              </p>
            </div>

            <div className="text-center color-light background-dark section script--admin--panel">
              <h2 className="display-3">
                <FormattedMessage id="script.admin_panel" />
              </h2>
              <img
                height="129"
                width="345"
                src="/upload/scripts/admin.png"
                alt="Admin Panel created by Kamil Wyremski"
                className="img"
                loading="lazy"
              />
              <p className="content">
                <FormattedMessage id="script.admin_panel_description" />
              </p>
            </div>

            <div className="container text-center section script--language">
              <h2 className="display-3">
                <FormattedMessage id="script.language.title" />
              </h2>
              <img
                height="286"
                width="258"
                src="/upload/scripts/language.png"
                alt="Flags of countries in the world"
                className="img"
                loading="lazy"
              />
              <FormattedMessage
                id="script.language.desc"
                values={{
                  p: (chunks) => (
                    <p className="content" key={chunks}>
                      {chunks}
                    </p>
                  ),
                  strong: (chunks) => <strong key={chunks}>{chunks}</strong>,
                  breakingLine: <br />,
                }}
              />
            </div>

            <div className="text-center section background-light script--gallery">
              <h2 className="display-3">
                <FormattedMessage id="script.gallery" />
              </h2>
              <br />
              <div className="container script--gallery--photos">
                {gallery}
              </div>
            </div>

            <Lightbox
              open={lightboxIsOpen}
              close={() => setLightboxIsOpen(false)}
              slides={slides}
              index={photoIndex}
              plugins={[Zoom]}
              zoom={{ maxZoomPixelRatio: 2 }}
              labels={{
                "Zoom in": intl.formatMessage({ id: "script.gallery.zoom_in" }),
                "Zoom out": intl.formatMessage({ id: "script.gallery.zoom_out" }),
              }}
              on={{
                view: ({ index }) => setPhotoIndex(index),
              }}
              controller={{ closeOnBackdropClick: true }}
            />

            <div className="text-center container section">
              <div className="content">
                <h2 className="display-3">
                  <FormattedMessage id="script.demo.title" />
                </h2>
                <br />

                <h3 className="display-1">
                  <FormattedMessage
                    id="script.demo.desc"
                    values={{
                      strong: (chunks) => <strong key={chunks}>{chunks}</strong>,
                      a: (chunks) => (
                        <a
                          href={"https://" + chunks}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={script_name}
                          key={chunks}
                        >
                          {chunks}
                        </a>
                      ),
                    }}
                  />
                </h3>

                <br />

                <p>
                  <FormattedMessage
                    id="script.demo.desc2"
                    values={{
                      strong: (chunks) => <strong key={chunks}>{chunks}</strong>,
                      a: (chunks) => (
                        <a
                          href={"https://" + chunks}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={script_name}
                          key={chunks}
                        >
                          {chunks}
                        </a>
                      ),
                      breakingLine: <br />,
                    }}
                  />
                </p>

                {list_domains.length > 0 && (
                  <p>
                    <FormattedMessage id="script.demo.list" />{" "}
                    <strong>{list_domains}</strong>
                  </p>
                )}

                <p>
                  <FormattedMessage
                    id="script.demo.manual"
                    values={{
                      a: (chunks) => (
                        <a
                          href="https://blog.wyremski.pl/instrukcja-instalacji-i-konfiguracji-skryptow/"
                          title="Instrukcja instalacji i konfiguracji skryptów"
                          target="_blank"
                          rel="noopener noreferrer"
                          key={chunks}
                        >
                          {chunks}
                        </a>
                      ),
                      breakingLine: <br />,
                    }}
                  />
                </p>
              </div>
            </div>

            <div className="text-center background-light script--info">
              <p className="display-1">
                <FormattedMessage id="script.desc2" />
              </p>
            </div>

            <div className="text-center container section">
              <FormattedMessage
                id="script.desc3"
                values={{
                  h3: (chunks) => (
                    <h3 className="display-2" key={chunks}>
                      {chunks}
                    </h3>
                  ),
                  p: (chunks) => <p key={chunks}>{chunks}</p>,
                  breakingLine: <br />,
                }}
              />

              <a
                href={script.buy_url}
                title={script_name}
                className="script--buy"
              >
                {script.free ? (
                  <FormattedMessage id="script.download" />
                ) : (
                  <FormattedMessage id="script.buy" />
                )}
              </a>
            </div>
          </section>
        </Transitions>
      )}

      {script_error404 && (
        <Error404
          language={language}
          handleLanguage={handleLanguage}
        />
      )}
    </main>
  );
};

export default Script;
