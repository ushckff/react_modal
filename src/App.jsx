import { useState } from "react";
import Modal from "./Modal";
import "./App.css";

const App = () => {
  const [isOpen, setIsOpen] = useState(true);
  const title = "Модальное окно";
  const text = "Содержимое модального окна";
  function onClose() {
    setIsOpen(false);
  }
  function onOpen() {
    setIsOpen(true);
  }
  return (
    <>
      <button onClick={onOpen} className="button">
        Открыть модальное окно
      </button>
      <Modal isOpen={isOpen} title={title} onClose={onClose}>
        <span className="desc__text">{text}</span>
        <img
          src="https://yac-wh-sb-prod-s3-media-07001.storage.yandexcloud.net/media/images/Shutterstock_352176329.original.jpg"
          alt="фото кота"
          className="desc__img"
        />
      </Modal>
    </>
  );
};

export default App;
