export default class Queue<T> {
    private sizeLimit: number;
    private tail: number;
    private front: number;

    constructor(private stack: T[], sizeLimit: number = 10) {
        this.sizeLimit = sizeLimit;
        this.top = -1                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               
        this.stack = []
    }


    push(item: T): void {
        this.top++;
        if (this.top > this.sizeLimit - 1) {
            console.log("Stack Overflow");

        }
        else {
            this.stack[this.top] = item;
            console.log(`${item} pushed to stack`);

        }


    }

    getStack(): T[] | string {
        if (this.top > this.sizeLimit) {
            console.log("Stack Overflow");

        }
        return this.stack;
    }

    pop(): T | string {
        if (this.stack.length === 0)
            return "Stack Underflow";
        else {
            const popped = this.stack.pop();
            this.top--;
            return popped === undefined ? "Stack Underflow" : popped;
        }
    }

    peek(): T | string {
        if (this.stack.length === 0) {
            return "Stack is empty";
        }
        return this.stack[this.top];

    }

}