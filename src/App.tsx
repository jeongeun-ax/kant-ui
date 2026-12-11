function App() {
  return (
    <div>
      {/* Tailwind 클래스 표기법
      <p>속성-값 p-4</p>
      <p>속성-색상-단계 bg-blue-500</p>
      <p>조건:클래스 hover:bg-blue-200</p> */}
      <div className="space-y-3">
        <p className="text-sm font-semibold text-indigo-500">KANT CAFE</p>
        <h1 className="text-3xl font-bold ">오늘의 커피</h1>
        <p className="text-amber-600">최고급 블루마운틴 원두 사용</p>
      </div>
    </div>
  );
}

export default App;
