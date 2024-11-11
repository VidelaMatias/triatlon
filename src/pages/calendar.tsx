import { format } from "@formkit/tempo";

export default function Calendario() {

  const events: any = [
    { title: 'La Etapa 33km / 1600+ . San Martin de los Andes, Arg.', start: '2024-12-01' },
    { title: 'Triatlon Short.  Azul, Arg.', start: '2025-01-04' },
    { title: 'Ironman 70.3. Punta del Este, Uruguay.', start: '2025-03-09' },
    { title: 'Tandil Adventure. Tandil, Arg.', start: '2025-05-06' },
    { title: 'Ultra trail Turmalina 66k. Cordoba.', start: '2025-06-07' },
    { title: '30k new balance. Buenos Aires, Arg.', start: '2025-07-07' },
    { title: '21k Buenos Aires, Arg.', start: '2025-08-25' },
    { title: 'Maraton Buenos Aires, Arg.', start: '2025-09-22' },
    { title: 'Hombre de Piedra. Tandil, Arg.', start: '2025-09-28' },
    { title: 'Heroes Raid Tandil. Tandil, Arg.', start: '2025-10-20' },
    { title: 'Maraton Nueva York, USA', start: '2025-11-04' }
  ];

  return (
    <div className="p-5 lg:p-20">
      <h1 className="text-3xl lg:text-5xl mb-4 text-center lg:text-start">Próximas carreras</h1>
      <div>
        <ul>
          {
            events.map((item: any, index: number) => {
              return (
                <li key={index} className="my-2">{item.title} - <span className="text-textHover">{format(item.start, 'long')}</span></li>
              )
            })
          }
        </ul>
      </div>
    </div>
  )
}
