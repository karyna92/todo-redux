import { Formik, Form, Field, ErrorMessage } from "formik";
import { useSelector, useDispatch } from "react-redux";
import { registerSchema } from "../../schemas/userSchema";
import { registerUser } from "../../store/slices/UserSlice"; 
import styles from "./auth.module.scss";

export default function Register() {
  const initialValues = {
    firstName: "",
    lastName: "",
    avatar: "",
    email: "",
    password: "",
  };

  const dispatch = useDispatch();
  const { isLoading, error } = useSelector((state) => state.user); 


  const handleSubmit = async (
    values,
    { setSubmitting, setStatus, resetForm }
  ) => {
    setStatus({ error: "" });

    try {
      // Dispatch the registerUser thunk 
     const user=  await dispatch(registerUser(values)).unwrap();
  
      resetForm();
    } catch (err) {
      // err is the payload from thunkAPI.rejectWithValue
      setStatus({ error: err });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={styles.authForm}>
      <h2>Register</h2>
      <Formik
        initialValues={initialValues}
        validationSchema={registerSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting, status }) => (
          <Form>
            <Field
              name="firstName"
              placeholder="First Name"
              className={styles.input}
              required
            />
            <ErrorMessage
              name="firstName"
              component="div"
              className={styles.error}
            />

            <Field
              name="lastName"
              placeholder="Last Name"
              className={styles.input}
            />
            <ErrorMessage
              name="lastName"
              component="div"
              className={styles.error}
            />

            <Field
              name="avatar"
              placeholder="Avatar URL"
              className={styles.input}
            />
            <ErrorMessage
              name="avatar"
              component="div"
              className={styles.error}
            />

            <Field
              name="email"
              type="email"
              placeholder="Email"
              className={styles.input}
              required
            />
            <ErrorMessage
              name="email"
              component="div"
              className={styles.error}
            />

            <Field
              name="password"
              type="password"
              placeholder="Password"
              className={styles.input}
              required
            />
            <ErrorMessage
              name="password"
              component="div"
              className={styles.error}
            />

            {status && status.error && (
              <div className={styles.error}>{status.error}</div>
            )}
            {error && <div className={styles.error}>{error}</div>}

            <button type="submit" disabled={isSubmitting || isLoading}>
              {isSubmitting || isLoading ? "Registering..." : "Register"}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
}
