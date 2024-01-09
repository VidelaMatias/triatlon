import Header from '@/components/header/header'
import '../app/globals.scss'
import Footer from '@/components/footer/footer'
import { Calendar, momentLocalizer } from 'react-big-calendar'
import moment from 'moment'
import "react-big-calendar/lib/css/react-big-calendar.css";

const localizer = momentLocalizer(moment)

export default function Calendario() {

  const events = [
    {
      start: moment('2024-01-11T06:57:45.121Z').toDate(),
      end: moment('2024-01-12T22:57:45.121Z').toDate(),
      title: "Cruce Tandilia - Tandil"
    },
    {
      start: moment('2024-01-21T06:57:45.121Z').toDate(),
      end: moment('2024-01-21T22:57:45.121Z').toDate(),
      title: "Duatlon Cross - Chavez"
    },
    {
      start: moment('2024-02-17T06:57:45.121Z').toDate(),
      end: moment('2024-02-17T:57:45.121Z').toDate(),
      title: "Epic Pagatonia 50k - Villa La Angostura"
    },
    {
      start: moment('2024-04-07T06:57:45.121Z').toDate(),
      end: moment('2024-04-07T:57:45.121Z').toDate(),
      title: "Half Ironman San Juan, Argentina"
    },
    {
      start: moment('2024-04-13T06:57:45.121Z').toDate(),
      end: moment('2024-04-13T:57:45.121Z').toDate(),
      title: "Maraton Chicago, USA"
    },
  ];

  return (
    <>
      <Header />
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
      <Footer />
    </>
  )
}
