// 참여 객체(Proxy, Subject, Client)
let ready = new Promise<string>((resolve) => {
  setTimeout(() => {
    resolve("biu~");
  }, Math.random() * 1000);
});

setTimeout(() => {
  ready.then((text) => {
    console.log(text);
  });
}, 999);

export interface Storage {
  get<T>(key: string): Promise<T | undefined>;
  set<T>(key: string, value: T): Promise<void>;
}

interface Permission {
  write: boolean;
  read: boolean;
}

export class IndexedDBStorage implements Storage {
  private dbPromise: Promise<IDBDatabase>;
  private permission: Permission;
  constructor(public name: string, public storeName = "default") {}

  private get dbReady(): Promise<IDBDatabase> {
    if (!this.dbPromise) {
      // 팩토리 메서드 -> 싱글톤(프록시)
      this.dbPromise = new Promise<IDBDatabase>((resolve, reject) => {
        let request = indexedDB.open(this.name);

        request.onsuccess = (event) => {
          resolve(request.result);
        };

        request.onerror = (event) => {
          reject(request.error);
        };
      });
    }

    return this.dbPromise;
  }

  get<T>(key: string): Promise<T> {
    if (!this.permission.read) {
      return Promise.reject<T>(new Error("Permission Denied"));
    }
    return this.dbReady.then(
      (db) =>
        new Promise<T>((resolve, reject) => {
          let transaction = db.transaction(this.storeName);
          let store = transaction.objectStore(this.storeName);

          let request = store.get(key);

          request.onsuccess = (event) => {
            resolve(request.result);
          };

          request.onerror = (event) => {
            reject(request.error);
          };
        })
    );
  }

  set<T>(key: string, value: T): Promise<void> {
    if (!this.permission.write) {
      return Promise.reject(new Error("Permission Denied"));
    }
    return this.dbReady.then(
      (db) =>
        new Promise<void>((resolve, reject) => {
          let transaction = db.transaction(this.storeName, "readwrite");
          let store = transaction.objectStore(this.storeName);

          let request = store.put(value, key);

          request.onsuccess = (event) => {
            resolve();
          };

          request.onerror = (event) => {
            reject(request.error);
          };
        })
    );
  }
}

async function saveUser(storage: Storage, userId: string, data: object) {
  await storage.set(userId, data); // Storage 인터페이스만 알면 됨
}

async function loadUser(storage: Storage, userId: string) {
  return await storage.get<object>(userId);
}

// IndexedDB 사용
const db = new IndexedDBStorage("myDB");
await saveUser(db, "user:1", { name: "Alice" });
