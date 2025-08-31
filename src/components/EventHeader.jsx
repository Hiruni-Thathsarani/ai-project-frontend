import React from 'react'
export const EventHeader = ({ title, image }) => {
    return (
        <div className="relative">
            <div className="h-64 sm:h-80 w-full">
                <img src={image} alt={title} className="w-full h-full object-cover" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                <h1 className="text-2xl sm:text-3xl font-bold text-white">{title}</h1>
            </div>
        </div>
    )
}