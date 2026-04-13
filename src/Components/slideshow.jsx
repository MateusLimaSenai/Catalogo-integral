import { useState, useEffect } from "react";

const imagens = [
  "https://nbg1.your-objectstorage.com/agfight/br/wp-content/uploads/2026/01/Jully-Poca-1000x600.jpg",
  "https://www.mktesportivo.com/wp-content/uploads/2026/03/leo_stronda_integralmedica.jpg",
  "https://lncimg.lance.com.br/cdn-cgi/image/width=950,quality=75,fit=pad,format=webp/uploads/2025/06/SaveClip.App_484296256_18354421288181910_7259903469485436403_n-aspect-ratio-512-320.jpg",
  "https://f.i.uol.com.br/fotografia/2026/01/05/1767624582695bcf86241fd_1767624582_3x2_md.jpg"
];

function Slideshow() {
  const [index, setIndex] = useState(0);

  // troca automática a cada 3s
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % imagens.length);
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  const proximo = () => {
    setIndex((index + 1) % imagens.length);
  };

  const anterior = () => {
    setIndex((index - 1 + imagens.length) % imagens.length);
  };

  return (

    <div className="slideshow">
        <h2>Conheça o nosso time!</h2>
      <img src={imagens[index]} alt="slide" />

      <button className="prev" onClick={anterior}>‹</button>
      <button className="next" onClick={proximo}>›</button>
    </div>
  );
}

export default Slideshow;