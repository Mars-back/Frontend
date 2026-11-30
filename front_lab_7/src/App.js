import Header from "./components/Header";
import Content from "./components/Content";
import Image from "./components/Image";
import GoodsCard from "./components/GoodsCard";

import apple from "./images/apple.jpg";
import pear from "./images/pear.jpg";
import grape from "./images/grape.jpg";
import peach from "./images/peach.jpg";
import banana from "./images/banana.jpg";
import orange from "./images/orange.jpg";

import "./App.css";

function App() {
    return (
        <>
            <Header />
            <Content />
            <Image />

            <h2>Галерея товарів</h2>

            <div className="gallery">
                <GoodsCard image={apple} name="Яблуко" price={15} />
                <GoodsCard image={pear} name="Груша" price={20} />
                <GoodsCard image={grape} name="Виноград" price={25} />
                <GoodsCard image={peach} name="Персик" price={18} />
                <GoodsCard image={banana} name="Банан" price={30} />
                <GoodsCard image={orange} name="Апельсин" price={22} />
            </div>
        </>
    );
}

export default App;
