// 참여객체(Component, Composite, Leaf, Client)
import * as Path from "path";
import * as FS from "fs";

// 컴포넌트의 추상화
abstract class FileSystemObject {
  constructor(public path: string, public parent?: FileSystemObject) {}

  get basename(): string {
    return Path.basename(this.path);
  }
}
class FileObject extends FileSystemObject {
  readAll(): Buffer {
    return FS.readFileSync(this.path);
  }
}
class FolderObject extends FileSystemObject {
  items: FileSystemObject[];

  constructor(path: string, parent?: FileSystemObject) {
    super(path, parent);

    this.items = FS.readdirSync(this.path).map((path) => {
      let stats = FS.statSync(path);

      if (stats.isFile()) {
        return new FileObject(path, this);
      } else if (stats.isDirectory()) {
        return new FolderObject(path, this);
      } else {
        throw new Error("Not Supported");
      }
    });
  }
}
