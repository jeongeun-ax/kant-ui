function App() {
  return (
    <div className="m-4">
      {/* Tailwind 클래스 표기법
      <p>속성-값 p-4</p>
      <p>속성-색상-단계 bg-blue-500</p>
      <p>조건:클래스 hover:bg-blue-200</p> */}
      <div className="space-y-3">
        <p className="text-sm font-semibold text-indigo-500">KANT CAFE</p>
        <h1 className="text-3xl font-bold ">오늘의 커피</h1>
        <p className="text-amber-600">최고급 블루마운틴 원두 사용</p>
      </div>

      {/* 박스 */}
      <div className="max-w-sm border border-slate-300 bg-white p-6 rounded-xl shadow-1xl">
        <h2 className="text-xl font-bold">오늘의 공지사항</h2>
        <p className="mt-2">오늘은 2차 역량 평가가 있습니다.</p>
      </div>

      {/* 버튼 */}
      <div className="flex flex-wrap gap-5 mt-3">
        <button
          type="button"
          className="cursor-pointer bg-indigo-500 rounded-lg px-4 py-2 text-white hover:bg-indigo-800 active:scale-95 transition"
        >
          주문하기
        </button>

        <button
          type="button"
          disabled
          className="cursor-pointer rounded-lg bg-indigo-600 px-4 py-1 text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          품절
        </button>
      </div>

      {/* 태그 또는 뱃지 */}
      <div className="flex flex-wrap gap-2 mt-3">
        <span className="bg-emerald-300 px-3 py-1 rounded-full font-medium">
          판매중
        </span>
        <span className="bg-fuchsia-950 px-3 py-1 rounded-full font-medium text-white">
          인기메뉴
        </span>
        <span className="bg-stone-800 px-3 py-1 rounded-full font-medium text-slate-300">
          품절메뉴
        </span>
      </div>

      {/* Flex 정렬 */}
      <div className="flex items-center justify-between border-slate-400 border rounded-lg p-5 mt-5">
        <div>
          <span className="text-5xl">☕</span>
        </div>
        <span className="font-bold">4,500원</span>
      </div>

      {/* 카드 UI */}
      <article className="mt-5 max-w-sm overflow-hidden border border-slate-400 bg-white rounded-2xl shadow-2xl">
        <div className="grid aspect-video place-items-center bg-amber-100 text-4xl">
          ☕
        </div>
        <div className="space-y-3 p-5">
          <h2 className="text-xl font-bold">아메리카노</h2>
        </div>
      </article>

      {/* 입력 폼과 검색 창 */}
      <div className="max-w-sm mt-5">
        <label className="font-medium block ">
          이메일
          <input
            type="email"
            placeholder="abc@naver.com"
            className="border border-stone-400 rounded-xl p-2 px-4 py-2 mt-2 w-full"
          />
        </label>
        <label className="font-medium block mt-3 mb-3">
          카테고리
          <select className="border w-full border-stone-400 rounded-xl px-4 py-2 p-2">
            <option>전체</option>
            <option>커피</option>
            <option>non커피</option>
          </select>
        </label>
        <label className="font-medium block">
          <input type="checkbox" className="mr-3" />
          알림받기
        </label>
        <button className="border py-2 w-full rounded-xl border-stone-400 bg-indigo-500 text-white mt-3">
          저장
        </button>
      </div>
    </div>
  );
}

export default App;
