
import React, { useState, useEffect, useCallback } from "react";
import { Link, NavLink } from "react-router-dom";
import { useIntl, FormattedMessage } from "react-intl";
import { messages } from "./../../Lang";
import "./Nav.scss";

const Nav = ({ language, component, meta, alternate_slug }) => {
  const intl = useIntl();

  const [active_mobile_menu, setActiveMobileMenu] = useState(false);
  const [nav_top, setNavTop] = useState("20px");

  const showHideMenu = useCallback(() => {
    setActiveMobileMenu((prev) => !prev);
  }, []);

  const onClickMenu = useCallback((event) => {
    setActiveMobileMenu(false);
    event.currentTarget.blur();
    window.scrollTo(0, 0);
  }, []);

  const handleScroll = useCallback(() => {
    let scrollTop = window.scrollY;

    if (scrollTop > 20) {
      scrollTop = 0;
    } else {
      scrollTop = 20 - scrollTop;
    }

    setNavTop(scrollTop + "px");
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);

    let nav_link_delay = 1;
    document.querySelectorAll("#navbar--menu .hide").forEach((link) => {
      const timeout = setTimeout(() => {
        link.classList.remove("hide");
      }, 200 * nav_link_delay);

      nav_link_delay++;
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [handleScroll]);

  let alternate_component = component;

  if (component === "error404") {
    alternate_component = "home";
  }

  let alternate_url = "";

  if (language === "pl") {
    alternate_url = messages["en"]["nav.link." + alternate_component];
  } else if (language === "en") {
    alternate_url = messages["pl"]["nav.link." + alternate_component];
  }

  if (alternate_slug) {
    alternate_url = alternate_url + "/" + alternate_slug;
  }

  return (
    <nav
      style={{ top: nav_top }}
      className={
        nav_top === "0px"
          ? "navbar shadow d-print-none"
          : "navbar d-print-none"
      }
    >
      <div
        className="container d-flex"
        role="navigation"
        aria-label={intl.formatMessage({ id: "nav.title.navigation" })}
      >
        <Link
          to={intl.formatMessage({ id: "nav.link.home" })}
          className="navbar--brand"
          title="Kamil Wyremski - Web Designer"
          rel="home"
        >
          Kamil Wyremski <small>Full Stack Web Developer</small>
        </Link>

        <button
          className={
            active_mobile_menu
              ? "open navbar--burger"
              : "navbar--burger"
          }
          onClick={showHideMenu}
          aria-controls="navbar--menu"
          aria-expanded={active_mobile_menu}
          aria-label={intl.formatMessage({ id: "nav.title.toggle" })}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul
          id="navbar--menu"
          className={
            active_mobile_menu
              ? "open d-flex navbar--menu"
              : "d-flex navbar--menu"
          }
        >
          <li className="hide">
            <NavLink
              to={intl.formatMessage({ id: "nav.link.home" })}
              className={({ isActive }) =>
                "nav--link" + (isActive ? " is-active" : "")
              }
              onClick={onClickMenu}
              title={intl.formatMessage({ id: "nav.title.home" })}
              rel="home"
            >
              <FormattedMessage id="nav.home" />
            </NavLink>
          </li>

          <li className="hide">
            <NavLink
              to={intl.formatMessage({ id: "nav.link.scripts" })}
              className={({ isActive }) =>
                "nav--link" + (isActive ? " is-active" : "")
              }
              onClick={onClickMenu}
              title={intl.formatMessage({ id: "nav.title.scripts" })}
            >
              <FormattedMessage id="nav.scripts" />
            </NavLink>
          </li>

          <li className="hide">
            <NavLink
              to={intl.formatMessage({ id: "nav.link.projects" })}
              className={({ isActive }) =>
                "nav--link" + (isActive ? " is-active" : "")
              }
              onClick={onClickMenu}
              title={intl.formatMessage({ id: "nav.title.projects" })}
            >
              <FormattedMessage id="nav.projects" />
            </NavLink>
          </li>

          <li className="hide">
            <NavLink
              to={intl.formatMessage({ id: "nav.link.contact" })}
              className={({ isActive }) =>
                "nav--link" + (isActive ? " is-active" : "")
              }
              onClick={onClickMenu}
              title={intl.formatMessage({ id: "nav.title.contact" })}
            >
              <FormattedMessage id="nav.contact" />
            </NavLink>
          </li>

          <li className="hide">
            <a
              href={alternate_url}
              className="nav--link"
              title={language === "pl" ? "en" : "pl"}
              hrefLang={language === "pl" ? "en" : "pl"}
              rel="alternate"
            >
              {language === "pl" ? "en" : "pl"}&nbsp;&#9656;
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Nav;
