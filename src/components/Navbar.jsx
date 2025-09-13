// import React from 'react'

// const Navbar = () => {
//   return (
//     <nav className="flex items-center justify-between px-6 py-4 bg-gray-100 shadow">
//       {/* Left side */}
//       <h1 className="text-xl font-bold">Good Morning</h1>

//       {/* Right side (Search input) */}
//       <input
//         type="text"
//         placeholder="Search..."
//         className="border border-gray-300 rounded-md px-3 py-2 w-60 focus:outline-none focus:ring-2 focus:ring-blue-500"
//       />
//     </nav>
//   )
// }

// export default Navbar
import React from 'react'
import image from '../assets/image.png'
import { Bell } from "lucide-react"

const Navbar = () => {
    return (
        <nav className="flex items-center justify-between px-6 py-4 bg-gray-100 shadow">
            {/* Left side */}
            <h1 className="text-xl font-bold">Good Morning</h1>

            {/* Right side (Search + Bell + Button) */}
            <div className="flex items-center gap-4">
                <input
                    type="text"
                    placeholder="Search..."
                    className="border border-gray-300 rounded-md px-3 py-2 w-60 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                {/* Bell Icon */}
                <button className="relative p-2 rounded-full hover:bg-gray-200 transition">
                    <Bell className="w-6 h-6 text-gray-600" />
                    {/* Optional red dot for notifications */}
                    <span className="absolute top-1 right-1 block w-2 h-2 bg-red-500 rounded-full"></span>
                </button>

                {/* Question Mark Icon */}

                {/* Question Mark Icon */}
                <button className="p-2 rounded-full hover:bg-gray-200 transition">
                    <span className="text-xl font-bold text-gray-600">?</span>
                </button>



                {/* Admin Button */}
                <button className="bg-white text-gray-700 px-4 py-2 rounded-md hover:bg-gray-100 transition flex items-center gap-2">
                    <img
                        src={image}
                        alt="Admin"
                        className="w-6 h-6 rounded-full"
                    />
                    <span>Admin</span>
                </button>
            </div>
        </nav>
    )
}

export default Navbar
// const Navbar = () => {
//   return (
//     <nav className="flex items-center justify-between px-6 py-4 bg-gray-100 shadow">
//       {/* Left side */}
//       <h1 className="text-xl font-bold">Good Morning</h1>

//       {/* Right side (Search + Button) */}
//       <div className="flex items-center gap-4">
//         <input
//           type="text"
//           placeholder="Search..."
//           className="border border-gray-300 rounded-md px-3 py-2 w-60 focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />
//         <button className="bg-white text-gray-700 px-4 py-2 rounded-md hover:bg-gray-100 transition flex items-center gap-2">
//           <img
//             src={image}
//             alt="Admin"
//             className="w-6 h-6 rounded-full"
//           />
//           <span>Admin</span>
//         </button>
//       </div>
//     </nav>
//   )
// }

// export default Navbar
