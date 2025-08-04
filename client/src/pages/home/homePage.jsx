import { useSelector, useDispatch } from "react-redux";
import {useEffect} from 'react';
import {useNavigate } from 'react-router-dom';
import Login from "../../components/auth/login";
import Register from "../../components/auth/register";
import styles from "./home.module.scss";
import { toggleRegisterModal } from "../../store/slices/ModalSlice";
import { fetchCurrentUser } from "../../store/slices/UserSlice";

export default function Home() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
 
  const{ registerModal} = useSelector((state) => state.modal);
    const { user } = useSelector((state) => state.user);
 
  const toggleForm = () => {
    dispatch(toggleRegisterModal());
  };

  useEffect(() => {
    dispatch(fetchCurrentUser());
  }, []);

  useEffect(() => {
    if (user) {
      navigate("/todo");
    }
  }, [user, navigate]);


  return (
    <div className={styles.authContainer}>
      <div className={styles.toggleWrapper}>
        <button onClick={toggleForm} className={styles.toggleButton}>
          {registerModal ? "Switch to Login" : "Switch to Register"}
        </button>
      </div>

      {registerModal ? <Register /> : <Login />}
    </div>
  );
}
