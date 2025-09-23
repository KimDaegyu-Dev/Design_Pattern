// 참여 객체(Target, Adapter, Adapter, Client)
namespace Adapter {
  export interface Storage {
    get<T>(key: string): Promise<T | undefined>;
    set<T>(key: string, value: T): Promise<void>;
  }

  export class IndexedDBStorage implements Storage {
    constructor(public db: IDBDatabase, public storeName = "default") {}

    // 팩토리 메서드
    static open(name: string): Promise<IndexedDBStorage> {
      return new Promise<IndexedDBStorage>((resolve, reject) => {
        let request = indexedDB.open(name);

        request.onsuccess = (event) => {
          let db = request.result as IDBDatabase;
          let storage = new IndexedDBStorage(db);
          resolve(storage);
        };

        request.onerror = (event) => {
          reject(request.error);
        };
      });
    }

    get<T>(key: string): Promise<T> {
      return new Promise<T>((resolve, reject) => {
        let transaction = this.db.transaction(this.storeName);
        let store = transaction.objectStore(this.storeName);

        let request = store.get(key);

        request.onsuccess = (event) => {
          resolve(request.result);
        };

        request.onerror = (event) => {
          reject(request.error);
        };
      });
    }

    set<T>(key: string, value: T): Promise<void> {
      return new Promise<void>((resolve, reject) => {
        let transaction = this.db.transaction(this.storeName, "readwrite");
        let store = transaction.objectStore(this.storeName);

        let request = store.put(value, key);

        request.onsuccess = (event) => {
          resolve();
        };

        request.onerror = (event) => {
          reject(request.error);
        };
      });
    }
  }

  export class MemoryStorage implements Adapter.Storage {
    private store = new Map<string, any>();
    async get<T>(key: string): Promise<T> {
      return this.store.get(key);
    }
    async set<T>(key: string, value: T): Promise<void> {
      this.store.set(key, value);
    }
  }
}
async function saveUser(
  storage: Adapter.Storage,
  userId: string,
  data: object
) {
  await storage.set(userId, data); // Storage 인터페이스만 알면 됨
}

async function loadUser(storage: Adapter.Storage, userId: string) {
  return await storage.get<object>(userId);
}

// IndexedDB 사용
const db = await Adapter.IndexedDBStorage.open("myDB");
await saveUser(db, "user:1", { name: "Alice" });

// Memory 사용
const memStore = new Adapter.MemoryStorage();
await saveUser(memStore, "user:2", { name: "Bob" });
