// 가장 간단한 싱글톤: 객체리터럴, 고유한 객체를 생성하는 가장 쉽고 빠른 방법임
const singleton = {
  foo(): void {
    console.log("bar");
  },
};

// private 프로퍼티가 필요할때
// private modifier는 컴파일 시점에만 영향을 미치며, 자바스크립트로 컴파일 된 후에는 사라진다
const singletonPrivate = new (class {
  private _bar = "bar";
  foo(): void {
    console.log(this._bar);
  }
})();

const singletonPrivateB = (() => {
  let bar = "bar";

  return {
    foo(): void {
      console.log(bar);
    },
  };
})();

// 새로운 인스턴스 생성을 위한 필요조건이 있을떄의 싱글톤
// 또는 lazy initialization이 필요할 때, 객체는 처음 access할 떄 초기화됨
class Singleton {
  bar = "bar";
  foo(): void {
    console.log(this.bar);
  }
  private static _default: Singleton;

  static get default(): Singleton {
    if (!Singleton._default) {
      Singleton._default = new Singleton();
    }

    return Singleton._default;
  }
}
