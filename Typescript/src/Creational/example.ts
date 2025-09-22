class Payload {
  weight: number;
}

class Engine {
  thrust: number;
}

class Stage {
  engines: Engine[];
}

// 기존의 js 방식의 로켓 제작 방법
// new 연산자가 있는 생성자 접근방식
// 빌드 프로세스와 제품(Rocket)간의 강한 연관관계를 암시한다
interface RocketThis {
  payload: {
    name: string;
  };
  stages: {
    engines: any[]; // engines의 타입을 더 구체적으로 지정할 수 있다면 수정하세요
  }[];
}
function Rocket(this: RocketThis) {
  this.payload = {
    name: "cargo ship",
  };
  this.stages = [
    {
      engines: [
        //...
      ],
    },
  ];
}
let rocket = new Rocket();

// Factory 함수
// 팩토리 함수는 해당 제품의 인터페이스를 의미하고, 그런 제품을 구축할 수 있는 능력을 요구한다
function buildRocket() {
  let rocket = {
    payload: {
      name: "cargo ship",
    },
    stages: {
      thrusters: [],
    },
  };
  return rocket;
}

let rocket2 = buildRocket();
