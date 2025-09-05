import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Tutor Center Sales Management
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Student exam schedule and sales tracking system
          </p>
        </div>
        
        <div className="mt-8 space-y-4">
          <Link
            href="/login"
            className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Login to System
          </Link>
          
          <div className="mt-4 grid grid-cols-1 gap-4 text-sm text-gray-600">
            <div className="p-4 bg-white rounded-lg shadow">
              <h3 className="font-medium text-gray-900">For Staff:</h3>
              <ul className="mt-2 space-y-1">
                <li>• Collect student exam schedules</li>
                <li>• Update student contact information</li>
                <li>• Fill sales reports for assigned students</li>
              </ul>
            </div>
            
            <div className="p-4 bg-white rounded-lg shadow">
              <h3 className="font-medium text-gray-900">For Managers:</h3>
              <ul className="mt-2 space-y-1">
                <li>• View uncontacted students</li>
                <li>• Assign staff to students</li>
                <li>• Monitor exam schedule overlaps</li>
                <li>• Review sales progress</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
