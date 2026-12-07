import '@testing-library/jest-dom/vitest';

// jsdom não implementa rolagem; o App chama scrollTo ao trocar de tela.
window.scrollTo = () => {};
Element.prototype.scrollIntoView = function scrollIntoView() {};
