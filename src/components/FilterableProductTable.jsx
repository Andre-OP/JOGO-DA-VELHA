import { useEffect, useState } from "react";

const PRODUCTS = [
  {category: "Fruits", price: "$1", stocked: true, name: "Apple"},
  {category: "Fruits", price: "$1", stocked: true, name: "Dragonfruit"},
  {category: "Fruits", price: "$2", stocked: false, name: "Passionfruit"},
  {category: "Vegetables", price: "$2", stocked: true, name: "Spinach"},
  {category: "Vegetables", price: "$4", stocked: false, name: "Pumpkin"},
  {category: "Vegetables", price: "$1", stocked: true, name: "Peas"}
];

function ProductTable({products,filterText,lastFilterTextLength,setLastFilterTextLength,apagado,setapagado}){
    
    setLastFilterTextLength(filterText.length)
    useEffect(
        ()=>{
            for(let x = 0;x<products.length;x++){
                if(filterText !='' && !products[x].name.toLowerCase().includes(filterText)){
                    document.getElementById(x).style.display='none';
                    apagado.push(x);
                    setapagado((prev)=>[...prev,x])

                }

            }
            if(apagado && filterText.length < lastFilterTextLength){
                for(let x of apagado){
                    console.log(x);
                    const el = document.getElementById(x);
                    if(el)el.style.display=''
                    
                }
                setapagado([])
            }
        }
        ,[filterText])
    return (
        <>
            <table border={'2px'}>
                <thead>
                    <tr>
                        <th>category</th>
                        <th>price</th>
                        <th>stocked</th>
                        <th>name</th>
                    </tr>
                </thead>
                <tbody>
                {products.map((produto,index)=>{
                                
                    return (
                        <tr id={index} key={index} >
                            <td>{produto.category}</td>
                            <td>{produto.price}</td>
                            <td>{produto.stocked?'yes':'no'}</td>
                            <td>{produto.name}</td>
                        </tr>
                    )
                    })
                }
                </tbody>
            </table>
        </>
    )
}
function SearchBar({filterText,OnFilterTextChange,OnInStockOnlyChange}){
    return(
        <form action="">
            <input type="text" value={filterText} placeholder="Search..." onChange={(e)=>{
                    OnFilterTextChange(e.target.value)
            }}/>
        </form>
    )
}
export default function FilterableProductTable(){
    const [filterText, setFilterText] = useState('');
    const [lastFilterTextLength,setLastFilterTextLength] =useState('')
    const [inStockOnly, setInStockOnly] = useState(false);
    const [apagado,setapagado] =useState([])
    return (
        <>
            
            <SearchBar filterText={filterText} inStockOnly={inStockOnly} OnFilterTextChange={setFilterText} OnInStockOnlyChange={setInStockOnly}/>

            <ProductTable apagado={apagado} setapagado={setapagado} lastFilterTextLength={lastFilterTextLength} setLastFilterTextLength={setLastFilterTextLength} products={PRODUCTS} filterText={filterText} inStockOnly={inStockOnly}/>
        </>
    )
}
