import styles from './Button.module.css'
const ButtonBack = ({ children, onClick, type }) => {
  return (
    <div>
      <button onClick={onClick} className={`${styles.btn} ${styles[type]}`}>
        {children}
      </button>
    </div>
  );
};

export default ButtonBack;
