import React from "react";

class Content extends React.Component {
    state = {
        film1: "",
        film2: ""
    };

    changeColor(film) {
        this.setState(previous => ({
            [film]: previous[film] === "color-one"
                ? "color-two"
                : "color-one"
        }));
    }

    render() {
        return (
            <div>
                <p>Місце народження: 31.05.2006, м. Луцьк.</p>

                <p>Освіта: Луцький ліцей № 21 імені Михайла Кравчука Луцької міської ради; НТУУ «КПІ ім. Ігоря Сікорського», м. Київ.</p>

                <p>Хобі:</p>
                <ul>
                    <li>Хокей із шайбою</li>
                    <li>Баскетбол</li>
                    <li>Програмування</li>
                </ul>

                <p>Улюблені фільми:</p>
                <ol>
                    <li
                        id="film1"
                        className={this.state.film1}
                        onClick={() => this.changeColor("film1")}
                    >
                        Вовк з Волл-стріт
                    </li>

                    <li
                        id="film2"
                        className={this.state.film2}
                        onClick={() => this.changeColor("film2")}
                    >
                        Зелена миля
                    </li>

                    <li>Месники</li>
                </ol>

                <p>Луцьк — одне з найдавніших міст України, адміністративний центр Волинської області. Місто розташоване на берегах річки Стир. Однією з найвідоміших пам'яток Луцька є замок Любарта. Мені подобається це місто своєю історією, красивою архітектурою та затишною атмосферою.</p>
            </div>
        );
    }
}

export default Content;
