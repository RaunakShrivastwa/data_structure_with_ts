import Node from "./Node";

export default class LinkedList<T> {
    head: Node<T> | null = null;
    tail: Node<T> | null = null;

    isEmpty(): boolean {
        return this.head === null;
    }

    push(value: T): void {
        const newNode = new Node(value);
        if (this.head === null) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            this.tail!.next = newNode;
            this.tail = newNode;
        }
        console.log(`Pushed ${value} to the list.`);

    }

    get(head: Node<T> | null): void {
        if (head === null) {
            return;
        }
        console.log(head.value);
        this.get(head.next);
    }

    pop(): T | null {
        if (this.head === null) {
            return null;
        }
        const value = this.head.value;
        this.head = this.head.next;
        if (this.head === null) {
            this.tail = null;
        }
        return value;
    }


}