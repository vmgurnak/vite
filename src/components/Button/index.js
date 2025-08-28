import styles from './Button.module.scss';

const Button = () => `
   <button class="${styles.root}">
      <span class="${styles.label}">Button</span>
   </button>
`;

export default Button;
