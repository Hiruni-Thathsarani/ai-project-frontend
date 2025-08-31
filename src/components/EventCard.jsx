import React from 'react'
import { EventHeader } from './EventHeader'
import { EventDetails } from './EventDetails'
export const EventCard = ({ event }) => {
  return (
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <EventHeader title={event.title} image={event.image} />
        <EventDetails event={event} />
      </div>
  )
}