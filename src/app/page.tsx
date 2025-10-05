export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="max-w-4xl mx-auto text-center p-8">
        <h1 className="text-6xl font-bold text-gray-900 mb-6">
          🏃‍♂️ Health & Fitness Tracker
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Your comprehensive solution for tracking health goals, activities, and nutrition
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-semibold mb-2">Dashboard</h3>
            <p className="text-gray-600">Track your progress with beautiful charts and statistics</p>
          </div>
          
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="text-4xl mb-4">🏋️‍♀️</div>
            <h3 className="text-xl font-semibold mb-2">Activities</h3>
            <p className="text-gray-600">Log workouts, runs, and all your physical activities</p>
          </div>
          
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="text-4xl mb-4">🍎</div>
            <h3 className="text-xl font-semibold mb-2">Nutrition</h3>
            <p className="text-gray-600">Monitor your daily food intake and nutrition goals</p>
          </div>
          
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-xl font-semibold mb-2">Goals</h3>
            <p className="text-gray-600">Set and track your health and fitness objectives</p>
          </div>
          
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="text-4xl mb-4">⚖️</div>
            <h3 className="text-xl font-semibold mb-2">Weight Tracking</h3>
            <p className="text-gray-600">Monitor your weight changes over time</p>
          </div>
          
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="text-4xl mb-4">📈</div>
            <h3 className="text-xl font-semibold mb-2">Analytics</h3>
            <p className="text-gray-600">Get detailed insights into your health journey</p>
          </div>
        </div>
        
        <div className="mt-12">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-colors">
            Get Started
          </button>
        </div>
        
        <div className="mt-8 text-sm text-gray-500">
          <p>Built with Next.js, TypeScript, PostgreSQL & Prisma</p>
          <p>Ready for your hackathon! 🚀</p>
        </div>
      </div>
    </div>
  )
}
