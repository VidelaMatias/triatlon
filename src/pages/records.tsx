import Header from '@/components/header/header'
import '../app/globals.scss'
import Footer from '@/components/footer/footer'

export default function Records() {
    return (
        <>
            <Header />
            <div className="p-5 lg:p-20">
                <h1 className="text-3xl lg:text-5xl mb-4 text-center lg:text-start">Mejores tiempos</h1>

                <h2 className="text-2xl  m-4">Maratón</h2>
                <table className="table-auto">
                    <thead>
                        <tr>
                            <th>Lugar</th>
                            <th>Tiempo</th>
                            <th>Año</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Paris, Francia</td>
                            <td>02:47:53</td>
                            <td>2023</td>
                        </tr>
                        <tr>
                            <td>Rosario, Arg.</td>
                            <td>02:51:16</td>
                            <td>2022</td>
                        </tr>
                        <tr>
                            <td>Buenos Aires, Arg.</td>
                            <td>3:02:53</td>
                            <td>2021</td>
                        </tr>
                        <tr>
                            <td>Mar del Plata, Arg.</td>
                            <td>03:44:59</td>
                            <td>2019</td>
                        </tr>
                    </tbody>
                </table>

                <h2 className="text-2xl  m-4">Medio Maratón</h2>
                <table className="table-auto">
                    <thead>
                        <tr>
                            <th>Lugar</th>
                            <th>Tiempo</th>
                            <th>Año</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Buenos Aires, Arg.</td>
                            <td>01:16:25</td>
                            <td>2022</td>
                        </tr>
                    </tbody>
                </table>

                <h2 className="text-2xl m-4">Half Ironman 70.3</h2>
                <table className="table-auto">
                    <thead>
                        <tr>
                            <th>Lugar</th>
                            <th>Tiempo</th>
                            <th>Año</th>
                        </tr>
                    </thead>
                    <tbody>
                    <tr>
                            <td>Lahti, Finlandia</td>
                            <td></td>
                            <td>2023</td>
                        </tr>
                        <tr>
                            <td>Pucón, Chile</td>
                            <td>4:37:37</td>
                            <td>2023</td>
                        </tr>
                        <tr>
                            <td>Cozumel, Mexico</td>
                            <td>4:34:03</td>
                            <td>2022</td>
                        </tr>
                    </tbody>
                </table>
                <h2 className="text-2xl  m-4">Ironman</h2>
                <table className="table-auto">
                    <thead>
                        <tr>
                            <th>Lugar</th>
                            <th>Tiempo</th>
                            <th>Año</th>
                        </tr>
                    </thead>
                    <tbody>
                    <tr>
                        <td>Emilia Romagna, Italia</td>
                        <td></td>
                        <td>2023</td>
                    </tr>

                    </tbody>
                </table>
            </div>
            <Footer />
        </>
    )
}