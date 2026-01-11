
import React from 'react';
import { Helmet as ReactHelmet } from 'react-helmet';

// Wrapper component to ensure `react-helmet` is always used
const Helmet = ({ children, ...props }) => {
  return <ReactHelmet {...props}>{children}</ReactHelmet>;
};

export { Helmet };
