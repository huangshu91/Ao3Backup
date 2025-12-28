import { useAuth } from '../contexts/AuthContext';

export default function Dashboard() {
  const { currentUser, logout } = useAuth();

  async function handleLogout() {
    try {
      await logout();
    } catch (error) {
      console.error('Failed to log out:', error);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-purple-600 p-5">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-2xl overflow-hidden">
        <div className="flex justify-between items-center px-8 py-8 bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
          <h2 className="text-3xl font-bold m-0">Dashboard</h2>
          <button
            onClick={handleLogout}
            className="px-5 py-2.5 bg-white/20 text-white border-2 border-white rounded-lg text-sm font-semibold cursor-pointer transition-colors hover:bg-white/30"
          >
            Log Out
          </button>
        </div>

        <div className="flex items-center gap-6 px-8 py-8 border-b border-gray-200">
          <div className="flex-shrink-0">
            {currentUser?.photoURL ? (
              <img
                src={currentUser.photoURL}
                alt="User avatar"
                className="w-20 h-20 rounded-full object-cover"
              />
            ) : (
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-4xl font-semibold">
                {currentUser?.email?.charAt(0).toUpperCase()}
              </div>
            )}
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2 mt-0">
              Welcome!
            </h3>
            <p className="text-indigo-500 text-base font-medium my-1">
              {currentUser?.email}
            </p>
            {currentUser?.displayName && (
              <p className="text-gray-600 text-sm my-1">
                {currentUser.displayName}
              </p>
            )}
            <p className="text-gray-400 text-xs font-mono mt-2 mb-0">
              User ID: {currentUser?.uid}
            </p>
          </div>
        </div>

        <div className="px-8 py-8 grid gap-5">
          <div className="p-6 bg-gray-50 rounded-lg border-l-4 border-indigo-500">
            <h4 className="text-lg font-bold text-gray-800 mb-3 mt-0">
              🔥 Firebase Connected
            </h4>
            <p className="text-gray-600 text-sm leading-relaxed m-0">
              Your app is successfully connected to Firebase!
            </p>
          </div>

          <div className="p-6 bg-gray-50 rounded-lg border-l-4 border-indigo-500">
            <h4 className="text-lg font-bold text-gray-800 mb-3 mt-0">
              ✅ Authentication Working
            </h4>
            <p className="text-gray-600 text-sm leading-relaxed m-0">
              You're logged in and authenticated.
            </p>
          </div>

          <div className="p-6 bg-gray-50 rounded-lg border-l-4 border-indigo-500">
            <h4 className="text-lg font-bold text-gray-800 mb-3 mt-0">
              🚀 Ready to Build
            </h4>
            <p className="text-gray-600 text-sm leading-relaxed m-0">
              Start building your app features here.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
