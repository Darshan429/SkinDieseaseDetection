
const DoctorLogin = ({ auth, setAuth, onLogin, onBack }) => {
  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="max-w-md w-full card">
        <button
          onClick={onBack}
          className="link-muted mb-6 flex items-center"
        >
          ← Back
        </button>

        <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
          Doctor Login
        </h2>

        <form onSubmit={(e) => { e.preventDefault(); onLogin(false); }} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              value={auth.email}
              onChange={(e) => setAuth({ ...auth, email: e.target.value })}
              className="input"
              placeholder="doctor@hospital.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              value={auth.password}
              onChange={(e) => setAuth({ ...auth, password: e.target.value })}
              className="input"
              placeholder="••••••••" required
            />
          </div>

          <button
            type="submit"
            className="w-full btn-primary"
          >
            Login
          </button>
        </form>

        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">Or</span>
            </div>
          </div>

          <button
            onClick={() => onLogin(true)}
            className="w-full mt-6 btn-outline"
          >
            Continue as Demo Doctor
          </button>
        </div>
      </div>
    </div>
  );
};

export default DoctorLogin;