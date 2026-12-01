import './cart-page.css'

function CartPage({cart}) {
    return (
        <div className='cart-page'>
            <h2>
                {cart.length ? 'Карзина' : 'Карзина пуста'}
                </h2>
            {
                cart.map(item => (
                    <div className='cart-item' key={item.id}>
                        <img src={item.image} alt='' />
                        <h3>{item.name}</h3>
                        <p>{item.count}</p>
                        <p>{item.price * item.count}</p>
                        <button>Удалить</button>



                    </div>
                ))
            }
        </div>
    )
} 
export default CartPage;