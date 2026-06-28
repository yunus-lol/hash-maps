export class HashMap {
  constructor() {
    this.capacity = 16;
    this.size = 0;
    this.loadFactor = 0.75;
    this.buckets = new Array(this.capacity).fill(null)
  }

  hash(key) {
    let hashCode = 0;

    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
    }

    return hashCode;
  }

  set(key, value) {
    const index = this.hash(key);
    if (this.buckets[index] === null) {
      const list = new LinkedList()
      this.buckets[index] = list;
      list.append(key, value)
      this.size++;
    } else if (this.buckets[index].contains(key)) {
      this.buckets[index].set(key, value);
    } else {
      this.buckets[index].append(key, value)
      this.size++;
    }

    if (this.size / this.capacity > this.loadFactor) {
      this.resize();
    }
  }

  resize() {
    const oldBuckets = this.buckets;

    this.capacity *= 2;
    this.buckets = new Array(this.capacity).fill(null);
    this.size = 0;

    oldBuckets.forEach(bucket => {
      if (bucket !== null) {
        let current = bucket.head;

        while (current !== null) {
          this.set(current.key, current.value);
          current = current.next;
        }
      }
    });
  }

  get(key) {
    const index = this.hash(key);
    const bucket = this.buckets[index];
    if (bucket === null) return null;

    let current = bucket.head;

    while (current !== null) {
      if (current.key === key) {
        return current.value;
      }

      current = current.next;
    }

    return null;
  }

  has(key) {
    const index = this.hash(key);
    const bucket = this.buckets[index];
    if (bucket === null) return false;
    
    let current = bucket.head;
    while (current !== null) {
      if (current.key === key) {
        return true;
      }

      current = current.next;
    }

    return false;
  }

  remove(key) {
    const index = this.hash(key);
    const bucket = this.buckets[index];
    if (bucket === null) return false;

    let current = bucket.head;
    let previous = null;
    
    while (current !== null) {
      if (current.key === key) {
        if (previous === null) {
          bucket.head = current.next
        } else {
          previous.next = current.next
        }

        this.size--;
        return true
      }

      previous = current;
      current = current.next;
    }

    return false;
  }

  length() {
    return this.size;
  }

  clear() {
    this.buckets = new Array(this.capacity).fill(null);
    return;
  }

  keys() {
    let indices = [];
    let arr = [];

    this.buckets.forEach((bucket, index) => {
      if (bucket !== null) indices.push(index);
    });

    for (let i = 0; i < indices.length; i++) {
      let bucket = this.buckets[indices[i]];
      let current = bucket.head;

      while (current !== null) {
        arr.push(current.key);
        current = current.next;
      }
    }

    return arr;
  }

  values() {
    let indices = [];
    let arr = [];

    this.buckets.forEach((bucket, index) => {
      if (bucket !== null) indices.push(index);
    });

    for (let i = 0; i < indices.length; i++) {
      let bucket = this.buckets[indices[i]];
      let current = bucket.head;

      while (current !== null) {
        arr.push(current.value);
        current = current.next;
      }
    }

    return arr;
  }

  entries() {
    let arr = [];
    const keys = this.keys();
    const values = this.values();

    for (let i = 0; i < keys.length; i++) {
      arr.push([keys[i], values[i]])
    }

    return arr;
  }
}

class Node {
  constructor(key, value) {
    this.key = key;
    this.value = value;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
  }

  append(key, value) { // adds value to end of list
    const newNode = new Node(key, value);

    if (this.head === null) {
      this.head = newNode;
      return;
    }

    let current = this.head;
    while (current.next !== null) {
      current = current.next;
    }

    current.next = newNode;
  }

  contains(key) { 
    let current = this.head;

    while (current !== null) {
      if (current.key === key) {
        return true;
      }

      current = current.next;
    }

    return false;
  }

  set(key, value) {
    let current = this.head

    while (current !== null) {
      if (current.key === key) {
        current.value = value;
        return;
      }

      current = current.next;
    }
  }
}

const map = new HashMap();
map.set("name", "yunus")
map.set("surname", "ahmed");
map.set("hello", "ahmed");

console.log(map)
console.log(map.entries())