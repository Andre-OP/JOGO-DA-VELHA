import Square from "./Square";
import './Board.css'
import { useEffect, useState } from "react";
export default function Board() {
   const [value,setvalue]=useState(Array(9).fill(null));
   const [lastvalue,setlastvalue]=useState('🔴');
   
   useEffect(()=>{
        if(winner(value)){
            setTimeout(() => {
                alert('O ganhador é a '+'👵'+' que escolheu '+lastvalue);
                
                // REINICIA O JOGO
                setvalue(Array(9).fill(null)); 
                setlastvalue('🔴')
            }, 100);
        }
   },[value])

   function handleclick(i){
        let array = value.slice();
        array[i] = lastvalue == '❎'?'🔴':'❎';
        setvalue(array);
        setlastvalue(array[i]);
    }
   function winner(value){
        const lines = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], 
            [0, 3, 6], [1, 4, 7], [2, 5, 8], 
            [0, 4, 8], [2, 4, 6]
        ];
        for(let index of lines){
            const [a,b,c] = index;
            if(value[a] && value[a] == value[b] && value[a] == value[c]){
                return lastvalue;
            }
           
        }
        return null;
   }
    return (  
        <>
        <h1>JOGO DAS VEIA 👵👵 KKKK</h1>
        <div className="board">
            <Square id='0' value={value} handleclick={handleclick}></Square>
            <Square id='1' value={value} handleclick={handleclick}></Square>
            <Square id='2'value={value} handleclick={handleclick}></Square>
            <Square id='3'value={value} handleclick={handleclick}></Square>
             <Square id='4'value={value} handleclick={handleclick}></Square>
            <Square id='5' value={value} handleclick={handleclick}></Square>
            <Square id='6' value={value} handleclick={handleclick}></Square>
            <Square id='7' value={value} handleclick={handleclick}></Square>
            <Square id='8'value={value} handleclick={handleclick}></Square>
              
            
        </div>
        </>
    );
}