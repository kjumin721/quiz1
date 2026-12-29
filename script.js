const foods = [
  {
    name: "김치찌개",
    emoji: "🍲",
    description: "잘 익은 김치를 푹 끓여 만든 얼큰한 찌개입니다. 따끈한 밥 한 공기와 함께 먹으면 속이 든든해집니다.",
  },
  {
    name: "치킨",
    emoji: "🍗",
    description: "바삭한 껍질과 촉촉한 속살이 매력입니다. 후라이드도 양념도 언제 먹어도 반가운 메뉴입니다.",
  },
  {
    name: "피자",
    emoji: "🍕",
    description: "쭉 늘어나는 치즈와 다양한 토핑을 한 번에 즐길 수 있습니다. 여럿이 나눠 먹기에도 좋습니다.",
  },
  {
    name: "초밥",
    emoji: "🍣",
    description: "새콤하게 간한 밥 위에 신선한 재료를 올린 음식입니다. 한 점마다 다른 맛을 고르는 재미가 있습니다.",
  },
  {
    name: "제육",
    emoji: "🥘",
    description: "돼지고기를 매콤한 고추장 양념에 볶아낸 음식입니다. 상추에 싸 먹으면 밥이 금방 사라집니다.",
  },
];

const menu = document.getElementById("menu");
const emoji = document.getElementById("food-emoji");
const foodName = document.getElementById("food-name");
const description = document.getElementById("food-description");

function showFood(index) {
  const food = foods[index];
  emoji.textContent = food.emoji;
  foodName.textContent = food.name;
  description.textContent = food.description;

  [...menu.children].forEach((button, i) => {
    button.setAttribute("aria-pressed", i === index);
  });
}

foods.forEach((food, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = food.name;
  button.addEventListener("click", () => showFood(index));
  menu.appendChild(button);
});

showFood(0);
