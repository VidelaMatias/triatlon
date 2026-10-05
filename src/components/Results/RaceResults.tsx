import React from 'react';
import data from '@/data/results.json';
import Link from 'next/link';
import TrophyIcon from '../trophyIcon';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown } from '@fortawesome/free-solid-svg-icons';
interface Carrera {
  carrera: string;
  ciudad: string;
  pais: string;
  distancia: string;
  puesto_general: string | null;
  puesto_categoria: string | null;
  tiempo: string | null;
  link?: string;
}

type Data = Record<string, Carrera[]>;

// Positions may be stored as strings or numbers in results.json.
const isPodium = (position: string | null) => ["1", "2", "3"].includes(String(position));
const hasValue = (value: string | null): value is string => value != null && value !== "" && value !== "-";
const formatPosition = (position: string) => /^\d+$/.test(String(position)) ? `#${position}` : position;

const RaceTable: React.FC = () => {
  if (!data || Object.keys(data).length === 0) return <div>No hay datos disponibles</div>;

  const getPosition = (position: string | null) => {
    if (position) {
      if (isPodium(position))
        return <div className='flex gap-2'>{position} <TrophyIcon /></div>
      else
        return position
    } else
      return "-"

  }

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="text-3xl font-bold text-center mb-6">Resultados de Carreras</h1>

      {[...Object.keys(data)].reverse().map((year: string, yearIndex: number) => {
        const carreras = (data as Data)[year];

        return (
          <div key={year} className="mb-2 md:mb-8">
            {/* Mobile: collapsible year (latest open) with one card per race instead of an 8-column table */}
            <details open={yearIndex === 0} className="md:hidden group">
              <summary className="sticky top-14 z-10 bg-bgprimary flex items-center justify-between gap-3 py-3 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <h2 className="text-2xl font-semibold">Resultados {year}</h2>
                <span className="flex items-center gap-2 text-sm text-gray-400">
                  {carreras.length} carreras
                  <FontAwesomeIcon icon={faChevronDown} className="transition-transform group-open:rotate-180" />
                </span>
              </summary>
              <ul className="flex flex-col gap-3 pb-4">
                {carreras.map((row: Carrera, index: number) => (
                  <li key={index} className="rounded-xl border border-gray-700 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-semibold leading-snug">{row.carrera}</p>
                        <p className="text-sm text-gray-400 mt-0.5">{[row.ciudad, row.pais].filter(Boolean).join(", ")}</p>
                      </div>
                      {hasValue(row.puesto_general) && (
                        <div className="shrink-0 text-right">
                          <div className="flex items-center justify-end gap-1 text-xl font-black tabular-nums text-bgYellow whitespace-nowrap">
                            {isPodium(row.puesto_general) && <TrophyIcon />}
                            {formatPosition(row.puesto_general)}
                          </div>
                          <p className="text-[11px] uppercase tracking-wider text-gray-400">General</p>
                        </div>
                      )}
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                      {row.distancia && <span className="rounded-full bg-white/10 px-2.5 py-1">{row.distancia}</span>}
                      {row.tiempo && <span className="rounded-full bg-white/10 px-2.5 py-1 font-semibold text-bgYellow tabular-nums">{row.tiempo}</span>}
                      {hasValue(row.puesto_categoria) && <span className="rounded-full bg-white/10 px-2.5 py-1">Categoría {formatPosition(row.puesto_categoria)}</span>}
                      {row.link && (
                        <Link href={row.link} target='_blank' rel='noopener noreferrer' aria-label={row.carrera} className="ml-auto py-1 font-semibold text-bgYellow">
                          Ver web ↗
                        </Link>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </details>

            <h2 className="hidden md:block text-2xl font-semibold text-center mb-4">Resultados {year}</h2>
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300 text-sm text-left">
                <thead>
                  <tr className="bg-gray-100 text-gray-600 uppercase text-xs font-semibold">
                    <th className="border border-gray-300 p-3">Carrera</th>
                    <th className="border border-gray-300 p-3">Ciudad</th>
                    <th className="border border-gray-300 p-3">País</th>
                    <th className="border border-gray-300 p-3">Puesto General</th>
                    <th className="border border-gray-300 p-3">Puesto Categoría</th>
                    <th className="border border-gray-300 p-3">Distancia</th>
                    <th className="border border-gray-300 p-3">Tiempo</th>
                    <th className="border border-gray-300 p-3">Web</th>
                  </tr>
                </thead>
                <tbody>
                  {carreras.map((row: Carrera, index: number) => (
                    <tr key={index} className="hover:bg-gray-100 hover:text-slate-700">
                      <td className="border border-gray-300 p-3">{row.carrera}</td>
                      <td className="border border-gray-300 p-3">{row.ciudad || "-"}</td>
                      <td className="border border-gray-300 p-3">{row.pais}</td>
                      <td className="border border-gray-300 p-3">{getPosition(row.puesto_general)}</td>
                      <td className="border border-gray-300 p-3">{row.puesto_categoria ?? "-"}</td>
                      <td className="border border-gray-300 p-3">{row.distancia || "-"}</td>
                      <td className="border border-gray-300 p-3">{row.tiempo || "-"}</td>
                      <td className="border border-gray-300 hover:text-red-700 p-3">{row.link ? <Link href={row.link} target='_blank' aria-label={row.carrera}>Link</Link> : "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default RaceTable;
