const meals = {
  breakfast: [
    { emoji: "🍳", name: "계란 토스트", description: "빠르게 만들어 든든하게 먹을 수 있습니다." },
    { emoji: "🥣", name: "야채죽", description: "속이 편안해 아침에 부담이 없습니다." },
    { emoji: "🥛", name: "그릭요거트와 과일", description: "가볍고 상큼하게 하루를 시작하기 좋습니다." },
  ],
  lunch: [
    { emoji: "🥘", name: "제육덮밥", description: "매콤한 제육으로 오후를 버틸 힘을 채웁니다." },
    { emoji: "🍲", name: "김치찌개", description: "얼큰한 국물과 밥 한 공기면 충분합니다." },
    { emoji: "🍣", name: "초밥", description: "깔끔하게 즐기고 싶은 날에 좋습니다." },
  ],
  dinner: [
    { emoji: "🍗", name: "치킨", description: "하루를 마무리하며 먹기 좋은 메뉴입니다." },
    { emoji: "🍕", name: "피자", description: "여럿이 나눠 먹기 좋습니다." },
    { emoji: "🥩", name: "삼겹살", description: "구워 가며 천천히 즐기는 저녁 메뉴입니다." },
  ],
};

const idols = [
  { emoji: "💖", name: "아이브 (IVE)", description: "2021년에 데뷔한 걸그룹입니다. 추천곡: LOVE DIVE" },
  { emoji: "✨", name: "에스파 (aespa)", description: "2020년에 데뷔한 걸그룹입니다. 추천곡: Next Level" },
  { emoji: "💜", name: "방탄소년단 (BTS)", description: "2013년에 데뷔한 보이그룹입니다. 추천곡: Dynamite" },
  { emoji: "💎", name: "세븐틴 (SEVENTEEN)", description: "2015년에 데뷔한 보이그룹입니다. 추천곡: 아주 NICE" },
];

const mealSelect = document.getElementById("meal");
const menuList = document.getElementById("menu-list");
const idolList = document.getElementById("idol-list");

function createItem({ emoji, name, description }) {
  const item = document.createElement("li");

  const icon = document.createElement("span");
  icon.className = "icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = emoji;

  const text = document.createElement("div");
  const title = document.createElement("h3");
  title.textContent = name;
  const detail = document.createElement("p");
  detail.textContent = description;

  text.append(title, detail);
  item.append(icon, text);
  return item;
}

function showMenus() {
  menuList.replaceChildren(...meals[mealSelect.value].map(createItem));
}

mealSelect.addEventListener("change", showMenus);
idolList.replaceChildren(...idols.map(createItem));
showMenus();
