import React from 'react';
import { useDispatch } from 'react-redux';
import { deleteAvatar, uploadAvatar } from '../../actions/user';

const Profile = () => {
  const dispatch = useDispatch();

  function changeHandler(e) {
    const file = e.target.files[0];
    dispatch(uploadAvatar(file));
  }

  const styles = {
    container: {
      maxWidth: '360px',
      margin: '40px auto',
      padding: '30px 25px',
      backgroundColor: '#fff',
      borderRadius: '15px',
      boxShadow: '0 12px 28px rgba(0, 0, 0, 0.12)',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      color: '#2c3e50',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '20px',
    },
    button: {
      background: 'linear-gradient(90deg, #2980b9, #3498db)',
      border: 'none',
      color: 'white',
      padding: '12px 24px',
      fontSize: '16px',
      fontWeight: '700',
      borderRadius: '15px',
      cursor: 'pointer',
      boxShadow: '0 8px 15px rgba(52, 152, 219, 0.3)',
      transition: 'background 0.3s ease, boxShadow 0.3s ease',
      width: '100%',
    },
    buttonHover: {
      background: 'linear-gradient(90deg, #3498db, #2980b9)',
      boxShadow: '0 10px 20px rgba(41, 128, 185, 0.5)',
    },
    inputFile: {
      width: '100%',
      padding: '8px 10px',
      borderRadius: '12px',
      border: '2px solid #bdc3c7',
      fontSize: '16px',
      cursor: 'pointer',
      transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
      outline: 'none',
    },
    inputFileFocus: {
      borderColor: '#2980b9',
      boxShadow: '0 0 8px rgba(41, 128, 185, 0.4)',
    }
  };

  // Для ховера кнопки в React inline styles — нужен useState:
  const [isHover, setIsHover] = React.useState(false);

  return (
    <div style={styles.container}>
      <button
        style={isHover ? {...styles.button, ...styles.buttonHover} : styles.button}
        onClick={() => dispatch(deleteAvatar())}
        onMouseEnter={() => setIsHover(true)}
        onMouseLeave={() => setIsHover(false)}
      >
        Удалить аватар
      </button>
      <input
        accept="image/*"
        onChange={changeHandler}
        type="file"
        style={styles.inputFile}
        onFocus={e => Object.assign(e.target.style, styles.inputFileFocus)}
        onBlur={e => Object.assign(e.target.style, { borderColor: '#bdc3c7', boxShadow: 'none' })}
      />
    </div>
  );
};

export default Profile;
