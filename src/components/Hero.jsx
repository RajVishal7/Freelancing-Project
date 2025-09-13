// import React from 'react'
// import { ArrowLeft } from "lucide-react"

// const Hero = () => {
//   return (
//     <div className="mt-6 flex items-center p-4 rounded-t-xl border border-gray-300 shadow-sm">
//       {/* Arrow with blue background */}
//       <div className="bg-blue-500 p-2 rounded-full">
//         <ArrowLeft className="w-5 h-5 text-white" />
//       </div>

//       {/* Heading text */}
//       <h1 className="font-bold text-lg ml-2">Create New Tools Comparison Blog</h1>

//       {/* Right Section (Buttons) */}
//       <div className="flex gap-2 ml-auto">
//         {/* Comparisional Blog */}
//         <button className="bg-blue-600 text-white px-4 py-2 rounded-xl z-10">
//           Comparisional Blog
//         </button>

//         {/* Normal Blog */}
//         <button className="bg-gray-200 px-6 py-2 rounded-xl -ml-4">
//           Normal Blog
//         </button>
//       </div>
//     </div>
//   )
// }

// export default Hero
import React from 'react'
import { ArrowLeft } from "lucide-react"

const Hero = () => {
  return (
    <div className="mt-6 p-4 rounded-t-xl border border-gray-300 shadow-sm bg-white w-full">
      {/* Top Row: Arrow + Heading + Buttons */}
      <div className="flex items-center mb-4">
        <div className="bg-blue-500 p-2 rounded-full">
          <ArrowLeft className="w-5 h-5 text-white" />
        </div>
        <h1 className="font-bold text-lg ml-2">Create New Tools Comparison Blog</h1>
        <div className="flex gap-2 ml-auto">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-xl z-10">
            Comparisional Blog
          </button>
          <button className="bg-gray-200 px-6 py-2 rounded-xl -ml-4">
            Normal Blog
          </button>
        </div>
      </div>  
    </div>
  )
}

export default Hero
