// 참여 객체(Flyweight, Flyweight Factory, Client)
class Image {
  constructor(url: string) {}
}

class Snowflake {
  image: Image;

  constructor(public style: string) {
    let url = style + ".png";
    this.image = new Image(url);
  }
  render(x: number, y: number, angle: number): void {}
}

const hasOwnProperty = Object.prototype.hasOwnProperty;
function getRandomInteger(max: number): number {
  return Math.floor(Math.random() * max);
}
// 더 쉽게 액세스할 수 있도록 팩토리가 플라이웨이트를 관리
// 눈송이 객체를 캐쉬함
class SnowflakeFactory {
  cache: {
    [style: string]: Snowflake;
  };

  get(style: string): Snowflake {
    let cache = this.cache;
    let snowflake: Snowflake;

    if (hasOwnProperty.call(cache, style)) {
      snowflake = cache[style];
    } else {
      snowflake = new Snowflake(style);
      cache[style] = snowflake;
    }

    return snowflake;
  }
}

const SNOW_STYLES = ["A", "B", "C"];

class SKY {
  constructor(public width: number, public height: number) {}

  snow(factory: SnowflakeFactory, count: number) {
    let stylesCount = SNOW_STYLES.length;

    for (let i = 0; i < count; i++) {
      let style = SNOW_STYLES[getRandomInteger(stylesCount)];
      let snowflake = factory.get(style);

      let x = getRandomInteger(this.width);
      let y = getRandomInteger(this.height);

      let angle = getRandomInteger(60);

      snowflake.render(x, y, angle);
    }
  }
}
