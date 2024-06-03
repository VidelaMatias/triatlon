import { Calendar, momentLocalizer } from 'react-big-calendar'
import moment from 'moment'
import "react-big-calendar/lib/css/react-big-calendar.css";

const localizer = momentLocalizer(moment)

export default function Calendario() {

  const events = [

    {
      start: moment('2024-06-09T06:57:45.121Z').toDate(),
      end: moment('2024-06-09T06:57:45.121Z').toDate(),
      title: "Duatlon, Rauch"
    },
    {
      start: moment('2024-06-30T06:57:45.121Z').toDate(),
      end: moment('2024-06-30T06:57:45.121Z').toDate(),
      title: "Vuelta a los Bosques, MTB Tandil"
    },
    {
      start: moment('2024-10-06T06:57:45.121Z').toDate(),
      end: moment('2024-10-06T06:57:45.121Z').toDate(),
      title: "HI Race, Olavarria"
    },
    {
      start: moment('2024-10-13T06:57:45.121Z').toDate(),
      end: moment('2024-10-13T:57:45.121Z').toDate(),
      title: "Maraton Major Chicago, USA"
    },
    {
      start: moment('2024-10-26T06:57:45.121Z').toDate(),
      end: moment('2024-10-26T06:57:45.121Z').toDate(),
      title: "Heroes Raid Series, Tandil"
    }
  ];

  return (
      <div className="p-5 lg:p-20">
        <h1 className="text-3xl lg:text-5xl mb-4 text-center lg:text-start">Próximas carreras</h1>
        <div>
          <ul>
            {
              events.map((item: any, index: number) => {
                return (
                  <li key={index} className="my-2">{item.title} - <span className="text-textHover">{moment(item.start).format('DD/MM/YYYY')}</span></li>
                )
              })
            }
          </ul>
        </div>
      </div>
  )
}
