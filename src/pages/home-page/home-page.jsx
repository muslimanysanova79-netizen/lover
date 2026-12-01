import "./home-page.css";
import main from '../../img/main.svg';
import arrow from '../../img/arrow.svg';
import { NavLink } from "react-router-dom";
import { product } from "../../data";
import Card from "../../components/card/card";
import block1 from '../../img/products.png';
import meatImg from '../../img/meat.png';
import fonImg from '../../img/fon.png';
import masterclassImg from '../../img/masterclass.png';
import mapImg from '../../img/karta.png';
import imagePreview from '../../img/image.png';
import logoImg from '../../img/logo.png'
import DetailPage from "../detail-page/detail-page";

function HomePage() {
    const blocks = [
        { title: 'Профессионализм', desc: 'Квалифицированные сотрудники с многолетним опытом работы ' },
        { title: 'Цена-качество', desc: 'Оптимальное соотношение стоимости и качества премиальной продукции' },
        { title: 'Опт и розница', desc: 'Работаем как с оптовыми поставками, так и с розничной доставкой' },
        { title: ' Гарантии', desc: 'Долгосрочные гарантии на свежесть и качество продукции' },
        { title: 'Особые условия', desc: 'Специальные условия для постоянных клиентов и партнеров' },
        { title: 'Высокий сервис', desc: 'Индивидуальный подход и высокий уровень обслуживания клиентов' },
    ];

    return (
        <div className='main'>
            <div className='main-container'>
                <div className='block-left'>
                    <h1>Level food - ваши качественные поставки премиального мяса</h1>
                    <p>Мы - динамично развивающаяся компания в сфере ресторанного бизнеса (Horeca) с индивидуальным подходом к каждому клиенту</p>
                    <button>Сделать заказ</button>
                </div>
                <img src={main} alt='' />
            </div>

            <div className='second-container'>
                {
                    blocks.map((item, index) => {
                        return (
                            <div className='item' key={index}>
                                <img src={arrow} alt="" />
                                <h4>{item.title}</h4>
                                <p>{item.desc}</p>
                            </div>
                        )
                    })
                }
            </div>

            <div className="product">
                <div className="product-title">
                    <h2>Товары</h2>
                    <NavLink to="/catalog">Смотреть все</NavLink>
                </div>
                <div className="product-item">
                    {
                        product.map((item, index) => <Card data={item} key={index} />)
                    }
                </div>
            </div>

            <div className="productss">
                <div className="card7">
                    <h2>Ваше лучшее мясо - здесь!</h2>
                    <p>
                        Level Food — это синоним премиального качества и <br />широкого ассортимента мясной продукции. Мы гордимся <br /> тем, что предлагаем нашим клиентам только лучшее мясо, <br /> соответствующее высочайшим стандартам. Каждый продукт <br /> проходит строгий контроль качества, чтобы вы могли быть <br /> уверены в его свежести, вкусе и пользе.
                    </p>
                </div>

                <div className="card8">
                    <div className="card-border"></div>
                    <img src={block1} alt="" />
                </div>
            </div>

            <section className="level">
                <div className="level-left">
                    <img src={meatImg} alt="Meat" />
                    <span className="level-tag">Level Food</span>
                    <div className="level-bottom">
                        <span>Premium marble beef</span>
                        <span>Meat food</span>
                    </div>
                </div>

                <div className="level-right">
                    <p>
                        Разнообразие продукции позволяет удовлетворить запросы <br /> даже самых взыскательных клиентов. Мы предлагаем как <br /> оптовые поставки для ресторанов и предприятий HoReCa, <br /> так и розничные заказы для частных клиентов. Благодаря  <br />собственному логистическому парку и складу в Казани, мы <br />обеспечиваем быструю доставку и всегда поддерживаем <br /> оптимальный запас продукции.
                    </p>
                    <p>
                        Level Food — это не просто поставщик мяса, это гарантия <br /> качества, свежести и высокого сервиса. Мы ценим каждого <br />  клиента и стремимся предложить лучшее, чтобы ваши блюда <br /> всегда были безупречными.
                    </p>
                </div>
            </section>

            <section className="quality-section">
                <img src={fonImg} alt="Products" className="quality-img" />
                <div className="quality-content">
                    <h1>МЫ РАБОТАЕМ НА КАЧЕСТВО</h1>
                    <p>В нашей компании индивидуальный подход к каждому клиенту, что делает нашу <br />компанию уникальной на рынке.</p>
                    <p>Свой логистический парк автомобилей с холодильными камерами позволяет <br />быстро и качественно доставить продукцию, с соблюдением всех условий хранения и транспортировки.</p>
                    <p>Так же у нас есть свой склад, в городе Казани, что даёт нам преимущество в <br /> плане наличия товара.</p>
                </div>
            </section>

            <section className="masterclass-section">
                <h2 className="masterclass-title">Наш мастер-класс - как это было?</h2>
                <img src={masterclassImg} alt="Наш мастер-класс" className="masterclass-img" />
            </section>

            {/* --- СОЛ ЖАККА КАРТА, ОҢ ЖАККА СҮРӨТ ЖАНА ФУТЕР БӨЛҮКЧӨСҮ --- */}
            <div className="bottom-wrapper">
                <section className="location-section">
                    <div className="container">
                        <h2 className="location-main-title">Где мы находимся?</h2>

                        <div className="location-grid">
                            {/* Сол колонна: Адрес жана Карта */}
                            <div className="location-col">
                                <div className="location-info">
                                    <h3 className="location-sub-title">Адрес</h3>
                                    <p className="location-address">
                                        Улица Родина, 2207 офис, 2 этаж Родина м-н, Советский район, Казань, 420087
                                    </p>
                                </div>
                                <div className="location-media-box">
                                    <img src={mapImg} alt="Карта расположения" className="location-img" />
                                </div>
                            </div>

                            {/* Оң колонна: Как нас найти? жана сүрөт */}
                            <div className="location-col location-col-right">
                                <div className="location-info">
                                    <h3 className="location-sub-title">Как нас найти?</h3>
                                </div>
                                <div className="location-media-box">
                                    <img src={imagePreview} alt="Как нас найти" className="location-img" />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <footer className="footer">
                    <div className="container">
                        <div className="footer-divider"></div>

                        <div className="footer-content">
                            <ul className="footer-nav">
                                <li><a href="#about">О компании</a></li>
                                <li><a href="#products">Товары</a></li>
                                <li><a href="#certificates">Сертификаты</a></li>
                            </ul>

                            <div className="footer-logo-box">
                                <img src={logoImg} alt="Level Food - Premium marble beef" className="footer-logo" />
                            </div>

                            <div className="footer-contacts">
                                <div className="footer-phones">
                                    <a href="tel:89397482149">8-939-748-21-49</a>
                                    <a href="tel:89179241189">8-917-924-11-89</a>
                                </div>
                                <a href="mailto:levelfood2023@yandex.ru" className="footer-email">
                                    levelfood2023@yandex.ru
                                </a>
                                <p className="footer-address">
                                    Республика Татарстан, г<br />
                                    Казань, ул Родина, зд. 2 к.<br />
                                    3, помещ. 207
                                </p>
                                <p className="footer-company">ООО "ЛЕВЕЛ ФУД"</p>
                            </div>
                        </div>
                    </div>
                </footer>
            </div>
        </div>
    );
}

export default DetailPage;