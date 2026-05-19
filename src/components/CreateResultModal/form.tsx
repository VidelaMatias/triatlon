import axios from "axios";
import { useState } from "react";

interface Result {
    name: string,
    year: string,
    place: string,
    distance: string,
    result: string
}

export const Form = () => {

    const initialState: Result = {
        name: '',
        year: '',
        place: '',
        distance: '',
        result: ''
    }

    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<Result>(initialState);

    const handleSubmitForm = async (event: React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
        setIsLoading(true);
        try {
            await axios({
                method: 'post',
                url: 'http://localhost:3000/results',
                headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
                data: JSON.stringify(result)
            });

        } catch (error) {
            console.error(error)
        } finally {
            setIsLoading(false);
            setResult(initialState);
        }
    }

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setResult(prev => ({ ...prev, [name]: value }));
    }

    return (
        <div >
            <h3 className="p-4 text-center">Create Result</h3>
            <form id="form" className="text-sm p-4">
                <div className="flex flex-col" >
                    <label htmlFor="name">Name</label>
                    <input id="name" name="name" className="my-2 rounded-sm invalid:border-red border border-blue-400" value={result.name} onChange={handleInputChange}></input>
                </div>

                <div className="flex flex-col" >
                    <label htmlFor="year">Year</label>
                    <input id="year" name="year" type="number" className="my-2 rounded-sm border border-blue-400" value={result.year} onChange={handleInputChange}></input>
                </div>

                <div className="flex flex-col" >
                    <label htmlFor="distance">Distance</label>
                    <input id="distance" name="distance" type="text" className="my-2 rounded-sm border border-blue-400" value={result.distance} onChange={handleInputChange}></input>
                </div>

                <div className="flex flex-col" >
                    <label htmlFor="place">Place</label>
                    <input id="place" name="place" type="text" className="my-2 rounded-sm border border-blue-400" value={result.place} onChange={handleInputChange}></input>
                </div>
                <div className="flex flex-col" >
                    <label htmlFor="result">Result</label>
                    <input id="result" name="result" type="text" className="my-2 rounded-sm border border-blue-400" value={result.result} onChange={handleInputChange}></input>
                </div>
                <button disabled={isLoading} type="button" onClick={handleSubmitForm} id="submitBtn" className="text-sm bg-white hover:opacity-50 rounded-sm h-5 flex items-center float-right w-auto p-4">Create</button>
            </form>
        </div>
    )
}