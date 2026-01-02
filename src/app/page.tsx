import React from 'react'

const Page = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-6">
      
      <figure className="flex flex-col md:flex-row-reverse items-center bg-white rounded-2xl shadow-xl overflow-hidden max-w-4xl w-full hover:shadow-2xl transition-all duration-300">
        
        {/* Image Section */}
        <div className="md:w-1/2 flex justify-center p-6">
          <img
            src="/sarah-dayan.jpg"
            alt="Sarah Dayan"
            className="w-40 h-40 md:w-56 md:h-56 object-cover rounded-full md:rounded-xl border-4 border-sky-400"
          />
        </div>

        {/* Text Section */}
        <div className="md:w-1/2 p-8 text-center space-y-4">
          <p className="text-lg md:text-xl font-medium text-gray-700">
            “Tailwind CSS is the only framework that I've seen scale
            on large teams. It’s easy to customize, adapts to any design,
            and the build size is tiny.”
          </p>

          <div>
            <h3 className="text-xl font-bold text-sky-600">
              Sarah Dayan
            </h3>
            <p className="text-gray-500">
              Staff Engineer, Algolia
            </p>
          </div>
        </div>

      </figure>
    </div>
  )
}

export default Page
