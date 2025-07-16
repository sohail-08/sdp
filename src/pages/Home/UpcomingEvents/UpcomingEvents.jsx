import { useState, useEffect } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

// Dummy events for July 2025
const dummyEvents = [
    { date: new Date(2025, 6, 10), title: "Pohela Boishakh Festival", location: "Dhaka" },
    { date: new Date(2025, 6, 18), title: "Eid-ul-Adha", location: "Nationwide" },
    { date: new Date(2025, 6, 25), title: "Bengali New Year Parade", location: "Chittagong" },
];

const UpcomingEvents = () => {
    const [value, setValue] = useState(new Date());
    const [eventsOnDate, setEventsOnDate] = useState([]);

    useEffect(() => {
        // Filter events matching the selected date
        const filtered = dummyEvents.filter(
            (e) =>
                e.date.toDateString() === value.toDateString()
        );
        setEventsOnDate(filtered);
    }, [value]);

    // Add dots or custom tile content for event dates
    const tileContent = ({ date, view }) => {
        if (
            view === "month" &&
            dummyEvents.find((e) => e.date.toDateString() === date.toDateString())
        ) {
            return <div className="bg-primary rounded-full w-2 h-2 mx-auto mt-1"></div>;
        }
        return null;
    };

    return (
        <section className="max-w-4xl mx-auto my-12 p-6 bg-base-100 rounded-lg shadow-md">
            <h2 className="text-3xl font-bold mb-6 text-center">Upcoming Events & Festivals</h2>

            <Calendar
                onChange={setValue}
                value={value}
                tileContent={tileContent}
            />

            <div className="mt-6">
                {eventsOnDate.length === 0 ? (
                    <p className="text-center text-gray-600">No events on this day.</p>
                ) : (
                    eventsOnDate.map((event, idx) => (
                        <div
                            key={idx}
                            className="border p-4 rounded-md shadow-sm mb-3 bg-base-200"
                        >
                            <h3 className="font-semibold">{event.title}</h3>
                            <p>Date: {event.date.toDateString()}</p>
                            <p>Location: {event.location}</p>
                        </div>
                    ))
                )}
            </div>
        </section>
    );
};

export default UpcomingEvents;
