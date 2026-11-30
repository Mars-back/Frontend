import { useState } from "react";
import city from "../city.jpg";

function Image() {
    const [visible, setVisible] = useState(true);
    const [width, setWidth] = useState(600);

    return (
        <div>
            {visible && (
                <div>
                    <a href="https://www.lutskrada.gov.ua/">
                        <img
                            src={city}
                            alt="Луцьк, замок Любарта"
                            width={width}
                        />
                    </a>
                </div>
            )}

            <button onClick={() => setVisible(true)}>
                Додати
            </button>

            <button onClick={() => setWidth(value => value + 100)}>
                Збільшити
            </button>

            <button onClick={() => setWidth(value => Math.max(100, value - 100))}>
                Зменшити
            </button>

            <button onClick={() => setVisible(false)}>
                Видалити
            </button>
        </div>
    );
}

export default Image;
