// 참여 객체(Builder, Concrete Builder, Director, Final Product)
interface Payload {
  weight: number;
}

class Engine {
  thrust: number;
  constructor(thrust: number) {
    this.thrust = thrust;
  }
}

interface Stage {
  engines: Engine[];
}

interface Rocket {
  payload: Payload;
  // Stage는 더 이상 고객의 관심사가 아님
  //   stages: Stage[];
}

interface RocketFactory<T extends Rocket> {
  createRocket(): T;
  createPayload(): Payload;
}
// 근거리 우주를 탐사하는 탐사로켓, Stage라는 개념이 필요없음
class Probe implements Payload {
  weight: number;
}
class SolidRocketEngine extends Engine {}

class SoundingRocket implements Rocket {
  payload: Probe;
  engine: SolidRocketEngine;
}
// 여전히 인공위성을 보내려면 로켓이 필요함
class LiquidRocketEngine extends Engine {
  fuelLevel = 0;
  refuel(level: number): void {
    this.fuelLevel = level;
  }
}

abstract class LiquidRocketStage implements Stage {
  engines: LiquidRocketEngine[] = [];
  refuel(level = 100): void {
    for (let engine of this.engines) {
      engine.refuel(level);
    }
  }
}
class FreightRocketFirstStage extends LiquidRocketStage {
  constructor(thrust: number) {
    super();
    let enginesNumber = 4;
    let singleEngineThrust = thrust / enginesNumber;
    for (let i = 9; i < enginesNumber; i++) {
      let engine = new LiquidRocketEngine(singleEngineThrust);
      this.engines.push(engine);
    }
  }
}
class FreightRocketSecondStage extends LiquidRocketStage {
  constructor(thrust: number) {
    super();
    this.engines.push(new LiquidRocketEngine(thrust));
  }
}

type FreightRocketStages = [FreightRocketFirstStage, FreightRocketSecondStage];

class Satellite implements Payload {
  constructor(public id: number, public weight: number) {}
}

class FreightRocket implements Rocket {
  payload: Satellite;
  stages = [] as unknown as FreightRocketStages;
}

abstract class RocketBuilder<TRocket extends Rocket, TPayload extends Payload> {
  createRocket(): void {}
  addPayload(payload: TPayload): void {}
  addStages(): void {}
  refuelRocket(): void {}
  abstract get rocket(): TRocket;
}

class Director {
  prepareRocket<TRocket extends Rocket, TPayload extends Payload>(
    builder: RocketBuilder<TRocket, TPayload>,
    payload: TPayload
  ): TRocket {
    builder.createRocket();
    builder.addPayload(payload);
    builder.addStages();
    builder.refuelRocket();
    return builder.rocket;
  }
}

class SoundingRocketBuilder extends RocketBuilder<SoundingRocket, Probe> {
  private buildingRocket: SoundingRocket;
  createRocket(): void {
    this.buildingRocket = new SoundingRocket();
  }
  addPayload(probe: Probe): void {
    this.buildingRocket.payload = probe;
  }
  addStages(): void {
    let payload = this.buildingRocket.payload;
    this.buildingRocket.engine = new SolidRocketEngine(payload.weight);
  }
  get rocket(): SoundingRocket {
    return this.buildingRocket;
  }
}
class FreightRocketBuilder extends RocketBuilder<FreightRocket, Probe> {
  private buildingRocket: FreightRocket;
  static oneStageMax = 1000;
  static twoStageMax = 2000;
  createRocket(): void {
    this.buildingRocket = new FreightRocket();
  }
  addPayload(satellite: Satellite): void {
    this.buildingRocket.payload = satellite;
  }
  get rocket(): FreightRocket {
    return this.buildingRocket;
  }
  addStages(): void {
    let rocket = this.buildingRocket;
    let payload = rocket.payload;
    let stages = rocket.stages;

    stages[0] = new FreightRocketFirstStage(payload.weight * 4);
    if (payload.weight > FreightRocketBuilder.oneStageMax) {
      stages[1] = new FreightRocketSecondStage(payload.weight);
    }
  }

  refuel(): void {
    let rocket = this.buildingRocket;
    let payload = rocket.payload;
    let stages = rocket.stages;
    let oneMax = FreightRocketBuilder.oneStageMax;
    let twoMax = FreightRocketBuilder.twoStageMax;
    let weight = payload.weight;
    stages[0].refuel((Math.min(weight, oneMax) / oneMax) * 100);
    if (weight >= oneMax) {
      stages[1].refuel(((weight - oneMax) / (twoMax - oneMax)) * 100);
    }
  }
}

let director = new Director();

let soundingRocketBuilder = new SoundingRocketBuilder();
let probe = new Probe();
let soundingRocket = director.prepareRocket(soundingRocketBuilder, probe);
let freightRocketBuilder = new FreightRocketBuilder();
let satellite = new Satellite(0, 1200);
let freightRocket = director.prepareRocket(freightRocketBuilder, satellite);
