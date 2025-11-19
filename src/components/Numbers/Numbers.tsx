import './Numbers.css'

interface Props{
    number:number;
}
const Numbers:React.FC<Props> = ({number}) => {
    return (
        <span className='number'>
            {number}
        </span>
    );
};

export default Numbers;