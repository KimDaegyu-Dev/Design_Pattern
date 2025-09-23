import type { SyncingRequest } from "./client";

export class Server {
  store: ServerDataStore = {
    items: {},
  };

  synchronize(request: SyncingRequest): SyncingResponse {
    let lastTimestamp = request.timestamp;
    let clientChanges = request.changes;
    let now = Date.now();
    let serverChanges: ServerChangeMap = Object.create(null);

    let items = this.store.items;

for (let id of Object.keys(clientChanges)){
  let clientChange = clientChanges[id];
  if( hasOwnProperty.call(items, id))
}

    for (let id of Object.keys(items)) {
      let item = items[id];
      if (item.timestamp > lastTimestamp) {
        serverChanges[id] = item.value;
      }
    }

    return {
      timestamp: now,
      changes: serverChanges,
    };
  }
}

// interface DataStore {
//   timestamp: number;
//   data?: string;
// }

export interface ServerDataItem {
  id: string;
  timestamp: number;
  lastModifiedTime: number;
  value: string;
}
export interface ServerDataStore {
  items: {
    [id: string]: ServerDataItem;
  };
}

export interface SyncingResponse {
  timestamp: number;
  changes: {
    [id: string]: string;
  };
}

interface ServerChangeMap {
  [id: string]: any;
}
