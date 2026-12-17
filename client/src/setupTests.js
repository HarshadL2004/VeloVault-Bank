// jest-dom adds custom jest matchers for asserting on DOM nodes.
import '@testing-library/jest-dom';

global.ResizeObserver = class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
};
