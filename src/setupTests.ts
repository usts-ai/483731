import '@testing-library/jest-dom';

jest.mock('framer-motion', () => {
  const mockReact = require('react');

  const handler = {
    get: (_target: Record<string, unknown>, prop: string) => {
      const Tag = prop;
      return ({
        children,
        ...rest
      }: {
        children?: mockReact.ReactNode;
        [key: string]: unknown;
      }) => {
        const {
          initial: _i,
          animate: _a,
          exit: _e,
          transition: _t,
          whileHover: _wh,
          whileTap: _wt,
          whileInView: _wv,
          viewport: _vp,
          layout: _l,
          style,
          ...htmlProps
        } = rest;
        return mockReact.createElement(Tag, { ...htmlProps, style }, children);
      };
    },
  };

  return {
    motion: new Proxy({}, handler),
    AnimatePresence: ({ children }: { children: mockReact.ReactNode }) =>
      mockReact.createElement(mockReact.Fragment, null, children),
    useScroll: () => ({ scrollYProgress: { get: () => 0 } }),
    useTransform: () => 0,
  };
});
