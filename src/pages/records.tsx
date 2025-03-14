
export default function Records() {
    return (
        <div className="p-5 lg:p-20">
            <h1 className="text-3xl lg:text-5xl mb-4 text-center lg:text-start">Mejores tiempos</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-5 ">
                <div>
                    <h2 className="text-2xl text-textHover m-4">Ironman</h2>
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
                                <td>9:08:13</td>
                                <td>2023</td>
                            </tr>

                        </tbody>
                    </table>
                </div>

                <div>
                    <h2 className="text-2xl text-textHover m-4">Half Ironman 70.3</h2>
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
                                <td>Punta del Este, Uruguay</td>
                                <td>4:27:02</td>
                                <td>2025</td>
                            </tr>
                            <tr>
                                <td>San Juan, Argentina</td>
                                <td>4:23:02</td>
                                <td>2024</td>
                            </tr>
                            <tr>
                                <td>Lahti, Finlandia</td>
                                <td>4:40:02</td>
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
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 p-5 ">
            <div>
                    <h2 className="text-2xl text-textHover m-4">50k Trail Running</h2>
                    <table className="table-auto">
                        <thead>
                            <tr>
                                <th>Lugar</th>
                                <th>Tiempo</th>
                                <th>Desnivel</th>
                                <th>Año</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Epic Patagonia. Villa la Angostura.</td>
                                <td>6:16:16</td>
                                <td>2800m</td>
                                <td>2024</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div>
                    <h2 className="text-2xl text-textHover m-4">45k Trail Running</h2>
                    <table className="table-auto">
                        <thead>
                            <tr>
                                <th>Lugar</th>
                                <th>Tiempo</th>
                                <th>Desnivel</th>
                                <th>Año</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Tandil, Arg.</td>
                                <td>3:48:16</td>
                                <td>1500m</td>
                                <td>2024</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div>
                    <h2 className="text-2xl text-textHover m-4">Maratón</h2>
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
                                <td>Chicago, USA</td>
                                <td>2:41:20</td>
                                <td>2024</td>
                            </tr>
                            <tr>
                                <td>Lima, Peru</td>
                                <td>2:41:38</td>
                                <td>2024</td>
                            </tr>
                            <tr>
                                <td>Paris, Francia</td>
                                <td>2:47:53</td>
                                <td>2023</td>
                            </tr>
                            <tr>
                                <td>Rosario, Arg.</td>
                                <td>2:51:16</td>
                                <td>2022</td>
                            </tr>
                            <tr>
                                <td>Buenos Aires, Arg.</td>
                                <td>3:02:53</td>
                                <td>2021</td>
                            </tr>
                            <tr>
                                <td>Mar del Plata, Arg.</td>
                                <td>3:44:59</td>
                                <td>2019</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div>
                    <h2 className="text-2xl text-textHover m-4">30k running</h2>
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
                                <td>1:50:16</td>
                                <td>2023</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div>
                    <h2 className="text-2xl text-textHover m-4">Medio Maratón</h2>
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
                                <td>Azul, Arg.</td>
                                <td>1:14:50 (+200dn)</td>
                                <td>2024</td>
                            </tr>
                            <tr>
                                <td>Tandil, Arg.</td>
                                <td>1:14:20</td>
                                <td>2023</td>
                            </tr>
                            <tr>
                                <td>Buenos Aires, Arg.</td>
                                <td>1:16:25</td>
                                <td>2022</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}