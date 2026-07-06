import { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState(""); // 입력한 도시 이름
  const [weather, setWeather] = useState(null); // API로 가져온 날씨 데이터
  const [loading, setLoading] = useState(false); // 로딩 상태

  // ⚠️ 본인의 OpenWeatherMap API Key를 여기에 넣으세요 (아래 키는 예시용입니다)
  // 예시 (네 진짜 키가 a1b2c3... 라면)
  const API_KEY = "2134242acc442a6ce6ffa2d8d202a7eb";
  const searchWeather = async () => {
    if (!city) return alert("도시 이름을 입력하세요!");

    setLoading(true);
    try {
      // OpenWeatherMap API 호출 (한글 데이터 요청을 위해 lang=kr 추가)
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=kr`,
      );

      if (!response.ok) {
        throw new Error("도시를 찾을 수 없습니다.");
      }

      const data = await response.json();
      setWeather(data); // 날씨 데이터 저장
    } catch (error) {
      alert(error.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  // ✨ 엔터키를 누르면 검색이 되도록 하는 함수
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      searchWeather();
    }
  };

  // 날씨 상태(id)에 따라 알맞은 이모지를 반환하는 함수
  const getWeatherEmoji = (statusId) => {
    if (statusId >= 200 && statusId < 300) return "⛈️"; // 천둥번개
    if (statusId >= 300 && statusId < 600) return "🌧️"; // 비
    if (statusId >= 600 && statusId < 700) return "❄️"; // 눈
    if (statusId === 800) return "☀️"; // 맑음
    return "☁️"; // 흐림
  };

  return (
    <div className="container">
      <h1>🌤 Weather Forecast</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="도시 이름(영어)을 입력하세요"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={handleKeyDown} /* ✨ 엔터키 감지 이벤트 추가 */
        />
        <button onClick={searchWeather}>검색</button>
      </div>

      {/* 로딩 중일 때 표시 */}
      {loading && (
        <div className="weather-card">
          <h2>로딩 중...</h2>
        </div>
      )}

      {/* 날씨 정보가 있을 때만 카드를 렌더링 */}
      {!loading && weather && (
        <div className="weather-card">
          <h2>
            {weather.name}, {weather.sys.country}
          </h2>
          <div className="weather-status">
            {getWeatherEmoji(weather.weather[0].id)}
          </div>
          <p style={{ color: "rgba(255,255,255,0.9)", margin: "-10px 0 10px" }}>
            {weather.weather[0].description}
          </p>
          <div className="temp">{Math.round(weather.main.temp)}°C</div>
          <div className="humidity">💧 습도 {weather.main.humidity}%</div>
        </div>
      )}

      {/* 처음 접속했거나 데이터가 없을 때 가이드 문구 */}
      {!loading && !weather && (
        <div className="weather-card">
          <h2>도시를 검색해 주세요</h2>
          <p style={{ color: "rgba(255,255,255,0.7)", marginTop: "10px" }}>
            궁금한 도시의 실시간 날씨를 알려드릴게요!
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
