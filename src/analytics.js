

import ReactGA from "react-ga4";

export const initGA = () => {
    ReactGA.initialize("G-XY8C4L51YM");
  ReactGA.send({
    hitType: "pageview",
    page: window.location.pathname,
  });
};