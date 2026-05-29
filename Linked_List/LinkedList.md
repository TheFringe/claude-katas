# Linked List — Solution Notes

## Implementation

```typescript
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

  isEmpty(): boolean { return this._size === 0; }
  size(): number { return this._size; }

  toArray(): T[] {
    const result: T[] = [];
    let node = this._head;
    while (node) { result.push(node.value); node = node.next; }
    return result;
  }
}
```

## Why `Node` as a plain object type?

In TypeScript, a node can be expressed as either a class or a plain object type:

```typescript
// Option A — plain object type (chosen)
type Node<T> = { value: T; next: Node<T> | null };

// Option B — class
class Node<T> {
  constructor(public value: T, public next: Node<T> | null = null) {}
}
```

The plain object type was chosen because:

- **No instantiation overhead** — `{ value, next }` is a literal; no `new Node(...)` call.
- **No extra file or export** — `Node` is an internal detail. Keeping it as a `type` prevents it from being imported by callers.
- **Structural typing fits naturally** — TypeScript's type system is structural, so a plain object that matches `{ value: T; next: Node<T> | null }` satisfies the type without inheritance.

The class form would be the right choice if nodes needed methods (e.g., `node.insert()`) or if you wanted to use `instanceof` checks.

---

## Node alternatives by language

### Java

Java has no structural types, so a node is always a class. The idiomatic form is a private static inner class to keep it hidden from callers:

```java
public class LinkedList<T> {
    private static class Node<T> {
        T value;
        Node<T> next;
        Node(T value) { this.value = value; }
    }

    private Node<T> head;
    private int size;
}
```

`private static` means the node class doesn't hold a reference to the outer `LinkedList` instance, which saves memory. Using a top-level class would expose `Node` as part of the public API, which is undesirable.

A `record` (Java 16+) is a concise alternative for immutable nodes:

```java
private record Node<T>(T value, Node<T> next) {}
```

Records are ideal when nodes are never mutated after creation (functional-style lists), but for a mutable list where `next` is reassigned, a regular class is more natural.

---

### Python

Python uses a class since it has no structural type aliases for mutable objects:

```python
class _Node:
    __slots__ = ("value", "next")

    def __init__(self, value, next=None):
        self.value = value
        self.next = next
```

`__slots__` replaces the default per-instance `__dict__` with a fixed-layout struct. For a list that may hold many nodes this reduces memory by ~40–60 bytes per node and speeds up attribute access.

The leading underscore on `_Node` is the Python convention for "private to this module" — there's no enforcement, but it signals that callers should not use `_Node` directly.

A `dataclass` is the modern shorthand:

```python
from dataclasses import dataclass
from typing import Optional

@dataclass
class _Node:
    value: object
    next: Optional["_Node"] = None
```

`dataclass` auto-generates `__init__`, `__repr__`, and `__eq__`. The tradeoff versus `__slots__` is that `dataclass` instances use `__dict__` by default (you can combine `@dataclass` with `__slots__` in Python 3.10+).

---

### JavaScript

JavaScript has no type system, so a node is either a plain object or a class. The plain object is most common because it has zero overhead and reads naturally:

```javascript
// Plain object (most common)
push(value) {
    this._head = { value, next: this._head };
}

// Class (useful if methods are needed)
class Node {
    constructor(value, next = null) {
        this.value = value;
        this.next = next;
    }
}
```

In JavaScript there is no way to hide the `Node` class from module consumers short of keeping it inside a closure or using a `WeakMap`. The plain object approach sidesteps this — since there is no `Node` identifier exported or even declared at module scope, consumers have no way to reference the internal structure.

---

### C\#

C# offers three idiomatic options depending on the use case:

**Private nested class** (most common for mutable nodes):

```csharp
public class LinkedList<T>
{
    private class Node
    {
        public T Value;
        public Node? Next;
        public Node(T value) => Value = value;
    }

    private Node? _head;
    private int _size;
}
```

**`record` or `record struct`** (C# 9+, for immutable/value-semantic nodes):

```csharp
private record Node(T Value, Node? Next);
```

Records generate `==`, `GetHashCode`, and `ToString` automatically and are immutable by default. They suit functional-style linked lists where nodes are never mutated, but require creating a new node chain on every structural change.

**`struct`** (for small, stack-allocated nodes — rarely used for linked lists):

```csharp
private struct Node { public T Value; public Node? Next; }
```

Structs are value types and live on the stack when used as local variables, but as soon as you store one in a field or behind a reference (`Node?`) it gets boxed onto the heap anyway. For linked lists — which are inherently heap-linked structures — a `struct` node buys nothing and the `class` form is preferred.

---

## `_size` cache

The implementation tracks size with a dedicated `_size` counter rather than walking the list on every `size()` call. This makes `size()` and `isEmpty()` O(1) instead of O(n). The tradeoff is that every `push` and `pop` must keep `_size` consistent, which is straightforward here because both operations are the only mutation points.
