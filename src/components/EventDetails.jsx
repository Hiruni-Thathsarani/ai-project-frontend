import React from 'react'
import { CalendarIcon, MapPinIcon, UserIcon, UsersIcon } from 'lucide-react'
export const EventDetails = ({ event }) => {
    return (
        <div className="p-6">
            <div className="mb-6">
                <p className="text-gray-700">{event.description}</p>
            </div>
            <div className="space-y-4">
                <div className="flex items-center">
                    <CalendarIcon className="h-5 w-5 text-blue-600 mr-3" />
                    <span className="text-gray-700">{event.date}</span>
                </div>
                <div className="flex items-center">
                    <MapPinIcon className="h-5 w-5 text-blue-600 mr-3" />
                    <span className="text-gray-700">{event.place}</span>
                </div>
                <div className="flex items-center">
                    <UserIcon className="h-5 w-5 text-blue-600 mr-3" />
                    <span className="text-gray-700">Hosted by {event.hostedBy}</span>
                </div>
                <div className="flex items-center">
                    <UsersIcon className="h-5 w-5 text-blue-600 mr-3" />
                    <span className="text-gray-700 capitalize">{event.type} event</span>
                </div>
            </div>
            <div className="mt-8">
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200">
                    Register for Event
                </button>
            </div>
        </div>
    )
}