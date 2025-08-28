import './styles.css'

type Props = {
    description: string;
}

export default function Button({description} : Props){
    return(
        <div className='dg-button'>
            <p>{description}</p>
        </div>
    )
}