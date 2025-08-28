import './styles.scss';

import Button from './components/Button/index.js';

import iconViteSrc from '@/icons/icon-vite.svg';

document.querySelector('#app').innerHTML = `
<section>
  ${Button()}
  ${Button()}
  ${Button()}
  <img src="/vite.svg" />
  <img src="${iconViteSrc}" />
</section>`;
