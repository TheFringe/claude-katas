type Node<T> = { value: T; next: Node<T> | null };

export class LinkedList<T> {
  private _size = 0;
  private _head: Node<T> | null = null;

  push(value: T): void {
    this._head = { value, next: this._head };
    this._size++;
  }

  pop(): T {
    const head = this._head;
    if (!head) throw new Error("List is empty");
    this._head = head.next;
    this._size--;
    return head.value;
  }

  peek(): T {
    if (!this._head) throw new Error("List is empty");
    return this._head.value;
  }

  isEmpty(): boolean {
    return this._size === 0;
  }

  size(): number {
    return this._size;
  }

  toArray(): T[] {
    const result: T[] = [];
    let node = this._head;
    while (node) {
      result.push(node.value);
      node = node.next;
    }
    return result;
  }
}
