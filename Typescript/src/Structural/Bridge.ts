// 참여객체(Abstraction, Refined Abstraction, Implementer, Concrete Implementer)
// Implementer
interface UIToolkit {
  drawBorder(): void;
  drawImage(src: string): void;
  drawText(text: string): void;
}

// Abstraction
abstract class UIElement {
  constructor(public toolkit: UIToolkit) {}

  abstract render(): void;
}

// Refined Abstraction
class TextElement extends UIElement {
  constructor(public text: string, toolkit: UIToolkit) {
    super(toolkit);
  }
  render(): void {
    this.toolkit.drawText(this.text);
  }
}
class ImageElement extends UIElement {
  constructor(public src: string, toolkit: UIToolkit) {
    super(toolkit);
  }
  render(): void {
    this.toolkit.drawImage(this.src);
  }
}
let toolkit: UIToolkit;

let imageElement = new ImageElement("foo.jpg", toolkit);
let textElement = new TextElement("bar", toolkit);

imageElement.render();
textElement.render();
