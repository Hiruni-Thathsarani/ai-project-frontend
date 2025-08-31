import React, { useEffect, useState } from 'react'
import { SearchIcon } from 'lucide-react'
import {EventCard} from "@/components/EventCard.jsx";

export const EventsPage = () => {
  const [events, setEvents] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [eventType, setEventType] = useState('all') // 'all', 'physical', or 'online'
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setIsLoading(true)
        const response = await fetch('http://localhost:8000/api/events')
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`)
        }
        const data = await response.json()
        setEvents(data)
        setError(null)
      } catch (err) {
        console.error('Error fetching events:', err)
        setError('Failed to load events. Please try again later.')
      } finally {
        setIsLoading(false)
      }
    }
    fetchEvents()
  }, [])
  const filteredEvents = events.filter((event) => {
    const matchesSearch =
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.hostedBy.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = eventType === 'all' || event.type === eventType
    return matchesSearch && matchesType
  })
  return (
      <div className="min-h-screen bg-white">
        <main className="container mx-auto px-4 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12">
            <div>
              <h2 className="text-4xl font-bold text-[#020817] mb-2">
                Upcoming Events
              </h2>
              <p className="text-gray-600 max-w-2xl">
                Join us at our upcoming events and workshops to learn, connect,
                and grow with fellow software engineers.
              </p>
            </div>
            <div className="mt-6 md:mt-0 flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4 w-full md:w-auto">
              <div className="relative flex-grow md:flex-grow-0">
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search events..."
                    className="w-full md:w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d8ff00] focus:border-transparent"
                />
                <SearchIcon className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              </div>
              <div className="flex space-x-2">
                <button
                    onClick={() => setEventType('all')}
                    className={`px-4 py-2 rounded-lg transition-colors duration-200 ${eventType === 'all' ? 'bg-[#020817] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                >
                  All
                </button>
                <button
                    onClick={() => setEventType('physical')}
                    className={`px-4 py-2 rounded-lg transition-colors duration-200 ${eventType === 'physical' ? 'bg-[#020817] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                >
                  In-person
                </button>
                <button
                    onClick={() => setEventType('online')}
                    className={`px-4 py-2 rounded-lg transition-colors duration-200 ${eventType === 'online' ? 'bg-[#020817] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                >
                  Online
                </button>
              </div>
            </div>
          </div>
          {isLoading ? (
              <div className="text-center py-16">
                <div
                    className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"
                    role="status"
                >
              <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">
                Loading...
              </span>
                </div>
                <p className="mt-4 text-gray-600">Loading events...</p>
              </div>
          ) : error ? (
              <div className="text-center py-12 bg-red-50 rounded-lg">
                <p className="text-red-600 text-lg">{error}</p>
                <button
                    onClick={() => window.location.reload()}
                    className="mt-4 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
                >
                  Try Again
                </button>
              </div>
          ) : filteredEvents.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg">
                  No events found matching your search criteria.
                </p>
              </div>
          ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredEvents.map((event) => (
                    <EventCard
                        key={event._id}
                        event={{
                          id: Number(event._id),
                          title: event.title,
                          description: event.description,
                          date: event.date,
                          place: event.place,
                          hostedBy: event.hostedBy,
                          type: event.type,
                          image: event.image,
                        }}
                    />
                ))}
              </div>
          )}
          {filteredEvents.length >= 6 && (
              <div className="mt-12 flex justify-center">
                <button className="bg-[#020817] text-white px-6 py-3 rounded-lg hover:bg-opacity-90 font-medium">
                  Load More Events
                </button>
              </div>
          )}
        </main>
      </div>
  )
}