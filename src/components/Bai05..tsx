import React from 'react'

export default function Bai05() {
  return (
    <div>
      <div className="relative w-[300px] h-[200px] bg-blue-100 rounded-lg p-4">
        <p className="text-gray-700">Relative parent</p>
        <button className="absolute bottom-4 right-4 bg-blue-400 text-white px-4 py-2 rounded-full">
          Absolute child
        </button>
      </div>
    </div>
  )
}