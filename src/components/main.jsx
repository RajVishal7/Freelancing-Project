import React from 'react'

const Main = () => {
  return (
    <div className="p-4 w-full">
      {/* Main Heading */}
      <h1 className="font-bold text-xl mb-6">Blog Hero Section</h1>

      {/* Row with two sections */}
      <div className="flex justify-between w-full gap-6 mb-4">
        {/* Left Section */}
        <div className="w-1/2">
          <p className="mb-2 font-medium">Heading</p>
          <input
            type="text"
            placeholder="Hero Heading..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm 
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Right Section */}
        <div className="w-1/2">
          <p className="mb-2 font-medium">Hero Body</p>
          <input
            type="text"
            placeholder="Hero Body..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm 
                       focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
          />
        </div>
      </div>

      {/* Row with two sections */}
      <div className="flex justify-between w-full gap-6">
        {/* Left Section */}
        <div className="w-1/2">
          <p className="mb-2 font-medium">Primary CTA Button Text</p>
          <input
            type="text"
            placeholder="e.g. Get Notion"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm 
                       focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
          />
          
        </div>

        {/* Right Section */}
        <div className="w-1/2">
          <p className="mb-2 font-medium">Primary CTA Button Link</p>
          <input
            type="text"
            placeholder="https://..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm 
                       focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
          />
        </div>
      </div>

      {/* Row with two sections */}
      <div className="flex justify-between w-full gap-6 mt-4">
        {/* Left Section */}
        <div className="w-1/2">
          <p className="mb-2 font-medium">Secandary CTA Button Text</p>
          <input
            type="text"
            placeholder="e.g., Get Motion"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm 
                       focus:outline-none focus:ring-2 focus:ring-blue-500 mt-4"
          />
          <p>the main button for user to proceed with the tool</p>
        </div>

        {/* Right Section */}
        <div className="w-1/2">
          <p className="mb-2 font-medium">Secandary CTA Button Link</p>
          <input
            type="text"
            placeholder="https://..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm 
                       focus:outline-none focus:ring-2 focus:ring-blue-500 mt-4"
          />
        </div>
      </div>

    </div>
  )
}

export default Main
