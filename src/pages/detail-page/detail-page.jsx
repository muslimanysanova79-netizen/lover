import './detail-page.css'
import { useParams } from 'react-router-dom';
import { product } from '../../data';
import Card from '../../components/card/card';
import { useState } from 'react';


function DetailPage({addToCart}) {

    const { id } = useParams()
    const [count,setCount] = useState(1)
    const finedProduct = product.find((item) => item.id === Number(id))

    function handleBuy(){
        addToCart(finedProduct,count)
        alert('товар добавлен в корзину')
    }

    if (!finedProduct) {
        return <div className='detail-page'><h2>Товар не найден</h2></div>
    }

    return (
        <div className='detail-page'>
            <div className='detail-container'>

                <img src={finedProduct.image} alt="" />
                <div className='detail-right'>
                    <div className='detail-product'>
                        <h2>{finedProduct.name}</h2>
                        <p>{finedProduct.desc}</p>
                        <h3>{finedProduct.price}</h3>
                    </div>

                    <div className='detail-btn'>
                        <button className='buy' onClick={handleBuy}>заказать</button>
                        <div className='counter'>
                            <button onClick={() => count > 1 ? setCount(count-1):1}>-</button>
                            <span>{count}</span>
                            <button onClick={() => setCount(count+1)}>+</button>

                        </div>
                    </div>



                </div>

            </div>
            <div className='bottom-block'>
                <h2>добавьте к заказу</h2>
                <div className='product-item'>
                      {
                product.map((item) => <Card data={item} key={item.id} /> )
                } 
                </div>
              
            </div>

        </div>
    )
}
export default DetailPage;