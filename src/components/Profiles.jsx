import {people} from './data.jsx'
import getImageUrl from './utils.js';
<style>
    <li></li>

</style>

export default function Profiles({render,setrender}){
//     id: 0,
//   name: 'Creola Katherine Johnson',
//   profession: 'mathematician',
//   accomplishment: 'spaceflight calculations',
//   imageId: 'MK3eW3A'
    const styles = {
        li:{
            display: 'flex',
            border:'1px solid black',
            marginBottom:'5px',
            backgroundColor:'#CECECE',
            gap:'50px',
            
        },
        
        img:{
            padding:'10px',
            borderRadius: '100%',
            width:'150px',
            height:'150px',
            objectFit: 'cover'
            
        },
       texto:{
            flex: 1,
            color:'white'
       }

    }
    const listpeople = people.map
    (
        (e)=>{
            const indexEspaco = (e.profession+' '+e.accomplishment).indexOf(' ');
            const secondEspaco = (e.profession+' '+e.accomplishment).slice(indexEspaco);
            console.log(secondEspaco)
            return (
                <>
                    <li key={e.id} style={styles.li}>
                        
                        <img style={styles.img}
                            src={getImageUrl(e)}
                            alt={e.name}
                        />
                        <p style={styles.texto}>
                            <b>{e.name}</b>
                            <br/>
                            {e.profession+' '}
                            {e.accomplishment}
                        </p>
                    </li>
                </>
                
            )
        }
    )

        return(
            <>
            <h1>Scientists</h1>
            <ul style={{listStyle:'none', border:'solid 1px black',padding:'20px',borderRadius: '5px',}}>
                    {listpeople}
            </ul>
                
            </>
        )
}