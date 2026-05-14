import AuthLayout from "../components/auth/AuthLayout";
import LoginForm from "../components/auth/LoginForm";

const Login = () => {
  return (
    <AuthLayout
      title="Welcome back! 👋"
      subtitle="Log in to continue your conversations and stay connected with your friends."
    >
      <LoginForm />
    </AuthLayout>
  );
};

export default Login;