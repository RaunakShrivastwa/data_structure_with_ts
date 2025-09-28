import Node from "./Node";
export default class BinaryTreeNode<T> { 

    public root: Node<T> | null = null;
     index: number;

    constructor() {
        this.index = -1;
    }

    push(items: T[]): Node<T> | null {
        this.index++;
        if (this.index >= items.length || items[this.index] === -1) return null;
        const node = new Node<T>(items[this.index]);
        node.left = this.push(items);
        node.right = this.push(items);
        if (this.index === 0) {
            this.root = node;
        }
        return node;
    }

    getRoot(): Node<T> | null {
        return this.root;
    }

    preOrder(head: Node<T> | null): void { 
        if(head === null) return;
        console.log(head.value);
        this.preOrder(head.left);
        this.preOrder(head.right);
    }

    levelOrder(head: Node<T> | null): void { 
        if (head === null) return;
        const queue: Array<Node<T> | null> = [];
        queue.push(head);
        queue.push(null);
        let str = '';
        while (queue.length > 0) {
            const node = queue.shift();
            if (node === null) {
                console.log(str.trim());
                if (queue.length > 0) { 
                    queue.push(null);
                }
            }
            else if (node !== undefined) {
                str += node.value + ' ';

                
            }
        }


    }

}
