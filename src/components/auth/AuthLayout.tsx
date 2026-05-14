interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

const AuthLayout = ({
  title,
  subtitle,
  children,
}: AuthLayoutProps) => {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">

      {/* Left Side */}
      <div className="hidden lg:flex bg-gradient-to-br from-violet-900 to-violet-700 items-center justify-center p-16 relative overflow-hidden">

        {/* Background Glow */}
        <div className="absolute w-[500px] h-[500px] bg-violet-500 opacity-20 blur-3xl rounded-full"></div>

        {/* Content */}
        <div className="relative z-10 max-w-md">

          {/* Logo */}
          <div className="w-20 h-20 rounded-3xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white text-4xl font-bold shadow-2xl">

            💬

          </div>

          {/* Heading */}
          <h1 className="mt-10 text-5xl font-bold text-white leading-tight">
            {title}
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-violet-100 text-lg leading-relaxed">
            {subtitle}
          </p>

        </div>
      </div>

      {/* Right Side */}
      <div className="flex items-center justify-center bg-gray-50 px-6 py-12">

        {children}

      </div>
    </div>
  );
};

export default AuthLayout;