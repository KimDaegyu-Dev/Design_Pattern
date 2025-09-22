// Constructor<T>: “매개변수 없는 생성자를 가진 타입 T의 생성자”를 표현.
// createFancyObject: 임의의 클래스 생성자를 받아서 해당 클래스 인스턴스를 만드는 제네릭 함수.
// 이런 패턴은 DI(의존성 주입), 팩토리 패턴, 테스트 코드 등에서 타입 안전하게 객체를 생성할 때 유용해요.

interface Constructor<T> {
  new (): T;
}

function createFancyObject<T>(constructor: Constructor<T>): T {
  return new constructor();
}

class Dog {
  bark() {
    console.log("멍멍!");
  }
}

const myDog = createFancyObject(Dog);
myDog.bark(); // "멍멍!"

// 상태가 있는 복제(stateful clone)
// 상태 없는 복제
// → 프로토타입(메서드, 구조)만 가져오고, 속성값(상태)은 초기화되거나 비어 있음.
// 상태가 있는 복제
// → 원본 객체의 프로퍼티 값까지 함께 복사하여, “같은 데이터를 가진 새로운 인스턴스”를 만드는 것.
// Object.assign이나 사용자 정의 clone() 메서드로 구현 가능.

// 언제 쓰일까?
// 프로토타입 기반 객체를 빠르게 여러 개 생성할 때.
// 원본 객체의 현재 상태를 스냅샷처럼 복제하고 싶을 때.

// “상태가 있는 복제”는 프로토타입 체인은 그대로 유지하면서, 원본이 가진 속성값(상태)까지 복사한 객체를 만드는 것을 말해요.
// 단순히 Object.create(proto)로 만든 것은 상태 없는 복제에 가깝고, 거기에 Object.assign() 같은 것을 써서 속성값까지 복사하면 상태가 있는 복제가 돼요.

// class Base {
//   state: number;
// }
// let base = new Base();
// base.state = 0;

// class Derived extends Base {}
// Derived.prototype = base;

// let derived = new Derived();
// console.log(derived.state);

const proto: {
  greet(): void;
} = {
  greet() {
    console.log(`Hello, I'm ${this.name}`);
  },
};

const original = Object.create(proto);
original.name = "Alice";
original.age = 30;
// original.greet();

// 상태 없는 복제 (프로토타입만 가져옴)
const clone1 = Object.create(Object.getPrototypeOf(original));
// clone1.name, clone1.age는 없음

// 상태가 있는 복제 (데이터까지 복사)
const clone2 = Object.assign(
  Object.create(Object.getPrototypeOf(original)),
  original
);

console.log(clone2.name); // "Alice"
console.log(clone2.age); // 30
// clone1.greet();
clone2.greet(); // "Hello, I'm Alice"
