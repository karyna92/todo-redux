import { Formik, Form, Field, ErrorMessage } from "formik";
import { useSelector, useDispatch } from "react-redux";
import { loginSchema } from "../../schemas/userSchema";
import { loginUser } from "../../store/slices/UserSlice";
import styles from "./auth.module.scss";

export default function Login() {
  const initialValues = {
    email: "",
    password: "",
  };
  const { isLoading } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  const handleSubmit = async (values, { setSubmitting, setStatus }) => {
    setStatus({ error: "" });

    try {
    await dispatch(loginUser(values)).unwrap();
    } catch (err) {
      setStatus({ error: err });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={styles.authForm}>
      <h2>Login</h2>

      <Formik
        initialValues={initialValues}
        validationSchema={loginSchema}
        onSubmit={handleSubmit}
      >
        {({ status }) => (
          <Form>
            <Field
              type="email"
              name="email"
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
              type="password"
              name="password"
              placeholder="Password"
              className={styles.input}
              required
            />
            <ErrorMessage
              name="password"
              component="div"
              className={styles.error}
            />

            {status?.error && (
              <div className={styles.error}>{status.error}</div>
            )}

            <button type="submit" disabled={isLoading}>
              {isLoading ? "Logging in..." : "Login"}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
}
