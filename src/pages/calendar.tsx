import { format } from "@formkit/tempo";

export default function Calendario() {

  const events = [

    {
      start: '2024-06-30',
      title: "Vuelta a los Bosques, MTB Tandil"
    },
    {
      start: '2024-07-14',
      title: "Duatlon, Azul"
    },
    {
      start: '2024-07-28',
      title: "Media maratón, Azul"
    },
    {
      start: '2024-08-25',
      title: "Maraton ciudad de San Rafael, Mendoza"
    },
    {
      start: '2024-10-06',
      title: "HI Race, Olavarria"
    },
    {
      start:'2024-10-13',
      title: "Maraton Major Chicago, USA"
    },
    {
      start: '2024-10-26',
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
                  <li key={index} className="my-2">{item.title} - <span className="text-textHover">{format(item.start,'long')}</span></li>
                )
              })
            }
          </ul>
        </div>
      </div>
  )
}
