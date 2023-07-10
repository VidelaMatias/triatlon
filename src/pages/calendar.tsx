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
      start: moment('2023-08-27T06:57:45.121Z').toDate(),
      end: moment('2023-08-27T22:57:45.121Z').toDate(),
      title: "WC IM 70.3 Finlandia"
    },
    {
      start: moment('2023-09-16T06:57:45.121Z').toDate(),
      end: moment('2023-09-16T22:57:45.121Z').toDate(),
      title: "Ironman Italia"
    },
    {
      start: moment('2023-11-11T06:57:45.121Z').toDate(),
      end: moment('2023-11-11T22:57:45.121Z').toDate(),
      title: "Tandilia - Tandil"
    },
    {
      start: moment('2023-11-26T06:57:45.121Z').toDate(),
      end: moment('2023-11-26T22:57:45.121Z').toDate(),
      title: "Gran Fondo 7 Lagos - SM de los Andes"
    },
    {
      start: moment('2024-01-07T06:57:45.121Z').toDate(),
      end: moment('2024-01-07:57:45.121Z').toDate(),
      title: "Ironman 70.3 Pucon, Chile"
    },
    {
      start: moment('2024-02-17T06:57:45.121Z').toDate(),
      end: moment('2024-02-17:57:45.121Z').toDate(),
      title: "Epic Pagatonia 50k Villa La Angostura"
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
