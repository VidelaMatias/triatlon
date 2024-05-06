import { Calendar, momentLocalizer } from 'react-big-calendar'
import moment from 'moment'
import "react-big-calendar/lib/css/react-big-calendar.css";

const localizer = momentLocalizer(moment)

export default function Calendario() {

  const events = [

    {
      start: moment('2024-05-19T06:57:45.121Z').toDate(),
      end: moment('2024-05-19T06:57:45.121Z').toDate(),
      title: "Maraton Lima, Peru"
    },
    {
      start: moment('2024-08-25T06:57:45.121Z').toDate(),
      end: moment('2024-08-25T06:57:45.121Z').toDate(),
      title: "21k Buenos Aires"
    },
    {
      start: moment('2024-09-28T06:57:45.121Z').toDate(),
      end: moment('2024-09-28T06:57:45.121Z').toDate(),
      title: "Hombre de Piedra, Tandil"
    },
    {
      start: moment('2024-10-13T06:57:45.121Z').toDate(),
      end: moment('2024-10-13T:57:45.121Z').toDate(),
      title: "Maraton Major Chicago, USA"
    },
    {
      start: moment('2024-10-26T06:57:45.121Z').toDate(),
      end: moment('2024-10-26T06:57:45.121Z').toDate(),
      title: "Heroes Raid Series Tandil"
    },
    {
      start: moment('2024-12-15T06:57:45.121Z').toDate(),
      end: moment('2024-12-15T:57:45.121Z').toDate(),
      title: "Half Ironman World Championship, Nueva Zelanda"
    },
  ];

  return (
      <div className="p-5 lg:p-20">
        <h1 className="text-3xl lg:text-5xl mb-4 text-center lg:text-start">Calendario</h1>
        <Calendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          defaultView="month"
          endAccessor="end"
          defaultDate={moment().toDate()}
          style={{ height: 500 }}
        />
        <div>
          <ul>
            {
              events.map((item: any, index: number) => {
                return (

                  <li key={index} className="mb-2">{item.title} - <b>{moment(item.start).format('DD/MM/YYYY')}</b></li>
                )
              })
            }
          </ul>
        </div>
      </div>
  )
}
