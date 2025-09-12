import axios from "axios";
import { useState, useEffect } from "react";
function Calling(){
    const [data, setData]=useState("Loading...");
    console.log(data);
    

    const getData=()=>{
        axios.get("https://api.adviceslip.com/advice")
        .then((data)=>{
            setData(data.data.slip.advice);
        });
    };
    useEffect(()=>{
        getData();
    }, []);
    return(
        <div>
            <h1>GeeksForGeeks</h1>
            <h3>{data}</h3>
        </div>
    );
}
export default Calling;