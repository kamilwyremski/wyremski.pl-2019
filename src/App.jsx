
import React, { Component } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { IntlProvider } from "react-intl";

import "./App.scss";

import { messages } from "./Lang";
import Meta from "./components/Meta/Meta";
import Nav from "./components/Nav/Nav";
import Home from "./components/Home/Home";
import Scripts from "./components/Scripts/Scripts";
import Script from "./components/Script/Script";
import Projects from "./components/Projects/Projects";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import Error404 from "./components/Error404/Error404";

class App extends Component {
  constructor() {
    super();

    this.state = {
      language: "pl",
      component: "home",
      alternate_slug: "",
      messages: messages,
      meta: "",
    };
  }

  componentDidMount() {
    window.addEventListener("scroll", this.doAnimations);
    this.doAnimations();
  }

  componentWillUnmount() {
    window.removeEventListener("scroll", this.doAnimations);
  }

  handleLanguage = (lang, component = "home", data = {}) => {
    this.setState((prevState) => {
      const nextMessages = data.messages
        ? {
          pl: { ...messages.pl, ...data.messages.pl },
          en: { ...messages.en, ...data.messages.en },
        }
        : prevState.messages;

      const nextAlternateSlug = data.script_name || "";

      const messagesChanged =
        JSON.stringify(prevState.messages) !==
        JSON.stringify(nextMessages);

      const metaChanged =
        JSON.stringify(prevState.meta) !== JSON.stringify(data);

      if (
        prevState.language === lang &&
        prevState.component === component &&
        prevState.alternate_slug === nextAlternateSlug &&
        !messagesChanged &&
        !metaChanged
      ) {
        return null;
      }

      return {
        language: lang,
        component: component,
        alternate_slug: nextAlternateSlug,
        messages: nextMessages,
        meta: data,
      };
    });
  };

  doAnimations = () => {
    const offset =
      document.documentElement.scrollTop + window.innerHeight;

    document.querySelectorAll(".animatable").forEach((animatable) => {
      if (animatable.offsetTop + 80 < offset) {
        animatable.classList.remove("animatable");
        animatable.classList.add("animated");
      }
    });
  };

  createRoute() {
    const routes = [];

    Object.keys(messages).forEach((lang, index) => {
      routes.push(
        <Route
          path={messages[lang]["nav.link.home"]}
          key={index + lang + "home"}
          element={
            <Home
              language={lang}
              handleLanguage={this.handleLanguage}
            />
          }
        />
      );

      routes.push(
        <Route
          path={messages[lang]["nav.link.scripts"]}
          key={index + lang + "scripts"}
          element={
            <Scripts
              language={lang}
              handleLanguage={this.handleLanguage}
            />
          }
        />
      );

      routes.push(
        <Route
          path={messages[lang]["nav.link.script"] + "/:script_slug"}
          key={index + lang + "script"}
          element={
            <Script
              language={lang}
              handleLanguage={this.handleLanguage}
            />
          }
        />
      );

      routes.push(
        <Route
          path={messages[lang]["nav.link.projects"]}
          key={index + lang + "projects"}
          element={
            <Projects
              language={lang}
              handleLanguage={this.handleLanguage}
            />
          }
        />
      );

      routes.push(
        <Route
          path={messages[lang]["nav.link.contact"]}
          key={index + lang + "contact"}
          element={
            <Contact
              language={lang}
              handleLanguage={this.handleLanguage}
            />
          }
        />
      );
    });

    return routes;
  }

  render() {
    console.info(
      "%cKamil Wyremski\n%cFull Stack Web Developer",
      "font-family: Montserrat, sans-serif; font-size: 24px; font-weight: bold;",
      "font-family: Montserrat, sans-serif; font-size: 14px;"
    );

    return (
      <IntlProvider
        locale={this.state.language}
        messages={this.state.messages[this.state.language]}
        key={this.state.language}
      >
        <Meta
          language={this.state.language}
          component={this.state.component}
          meta={this.state.meta}
        />

        <Router>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              minHeight: "100vh",
            }}
          >
            <Nav
              language={this.state.language}
              component={this.state.component}
              alternate_slug={this.state.alternate_slug}
            />

            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
              }}
            >
              <AnimatePresence mode="wait">
                <Routes>
                  {this.createRoute()}

                  <Route
                    path="*"
                    element={<Error404 />}
                  />
                </Routes>
              </AnimatePresence>
            </div>

            <Footer />
          </div>
        </Router>
      </IntlProvider>
    );
  }
}

export default App;
