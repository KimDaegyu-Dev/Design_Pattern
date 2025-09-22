class Payload {
  weight: number;
  constructor(weight: number) {
    this.weight = weight;
  }
}

class Engine {
  thrust: number;
  constructor(thrust: number) {
    this.thrust = thrust;
  }
}

class Stage {
  engines: Engine[];
  constructor(engines: Engine[]) {
    this.engines = engines;
  }
}

// 참여 객체(Product, Creator, ConcreteProduct, ConcreteCreator)
// Product
class Rocket {
  payload: Payload;
  stages: Stage[];
}

// Concrete Product
class Satellite extends Payload {
  constructor(public id: number) {
    super(200);
  }
}
class FirstStage extends Stage {
  constructor() {
    super([
      new Engine(1000),
      new Engine(1000),
      new Engine(1000),
      new Engine(1000),
    ]);
  }
}
class SecondStage extends Stage {
  constructor() {
    super([new Engine(1000)]);
  }
}
// Creator
class RocketFactory {
  buildRocket(): Rocket {
    // let rocket = new Rocket();
    let rocket = this.createRocket();
    let payload = this.createPayload();
    let stages = this.createStages();
    rocket.payload = payload;
    rocket.stages = stages;
    return rocket;
  }
  createRocket(): Rocket {
    return new Rocket();
  }
  createPayload(): Payload {
    return new Payload(0);
  }
  createStages(): Stage[] {
    let engine = new Engine(1000);
    let stage = new Stage([engine]);
    return [stage];
  }
}
let rocketFactory = new RocketFactory();
let rocket = rocketFactory.buildRocket();
// Concrete Creater
type FreightRocketStages = [FirstStage, SecondStage];

class FreightRocketFactory extends RocketFactory {
  nextStelliteId = 0;
  createPayload(): Satellite {
    return new Satellite(this.nextStelliteId++);
  }
  createStages(): FreightRocketStages {
    return [new FirstStage(), new SecondStage()];
  }
}

let freightRocketFactory = new FreightRocketFactory();
let freightRocket = freightRocketFactory.buildRocket();

// 특정 Stage를 구축하는 프로세스가 자동적으로 각각 다른 Stage 생성자로 분리되었음
