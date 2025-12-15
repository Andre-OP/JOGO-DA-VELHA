
function Square({id,value,handleclick}) {
   
  return <button id={id}className="square" onClick={()=>{
    handleclick(id)
  }}>{value[id]}</button>;
}
export default Square;