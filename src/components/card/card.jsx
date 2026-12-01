import './card.css'


function Card({data}) {
    return (
        <div className='card'>
      <img src={data.image} alt=''/>
      <h3>{data.name}</h3>
      <p>{data.desc}</p>
    <p>{data.prise}</p>
    <div>
        <button>Заказать</button>
        <button>Подробнее</button>
    </div>
        </div>
    )
}


export default Card;