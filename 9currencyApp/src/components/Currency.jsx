import React, { useEffect, useState } from 'react'
import '../css/currency.css';
import { BsArrowRightSquareFill, BsEmojiSurprise } from "react-icons/bs";
import axios from 'axios';


function Currency() {

    const [amount, setAmount] = useState(0);
    const [fromCurrency, setFromCurrency] = useState("");
    const [toCurrency, setToCurrency] = useState("EUR");
    const [result, setResult] = useState(0);
    const [error, setError] = useState("");

    let URL = "https://api.freecurrencyapi.com/v1/latest";
    let API_KEY = "fca_live_3oZsSwtDXqJrjDZB5uPVgfTtiJup4HmWdsQuX0RE";

    useEffect(() => {
        exchange();
    }, [])

    const exchange = async () => {

        setError("");

        try {
            const response = await axios.get(`${URL}?apikey=${API_KEY}&base_currency=${fromCurrency}`);
            console.log(response.data.data);
            console.log(response.data.data[toCurrency]);
            if (amount < 0) {
                setError("Please enter a valid number");
                return;
            }
            setResult((amount * Number(response.data.data[toCurrency])).toFixed(4));

        } catch (err) {
            if (err.response?.status === 200) {
                console.log("not found");
            } else {
                console.log("an error occured");
            }
        }


    }


    return (
        <div className='currencyBody'>
            <div className='currencyBox'>

                <div className='title'>
                    <h1>Exchange Currency</h1>
                </div>
                <div className='boxes'>
                    <input type="number" id="amount" placeholder='amount' value={amount} onChange={(e) => setAmount(e.target.value)}
                        style={{ paddingRight: "3px", textAlign: "center", fontSize: "17px" }} />
                    <select className='fromList' value={fromCurrency} onChange={(e) => (setFromCurrency(e.target.value))}
                        style={{ fontSize: "14px", textAlign: "center" }}>
                        <option>USD</option>
                        <option>EUR</option>
                        <option>TRY</option>
                    </select>
                    <BsArrowRightSquareFill size={23} color='rgb(21, 126, 110)' style={{ boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)" }} />
                    <select className='toList' value={toCurrency} onChange={(e) => (setToCurrency(e.target.value))}
                        style={{ fontSize: "14px", textAlign: "center" }}>
                        <option>EUR</option>
                        <option>USD</option>
                        <option>TRY</option>
                    </select>
                    <input type="number" id="result" readOnly value={result}
                        style={{ paddingLeft: "5px", fontSize: "17px", textAlign: "left" }} />
                </div>

                <div className='convert'>
                    <button className='convertButton' onClick={exchange}>Convert</button>
                </div>
                <div>
                    {error}
                </div>
            </div>
        </div>
    )
}

export default Currency