export default class QuickSort{

    Quick(arr: number[]): number[] | string{
        
        if (arr.length == 0) {
            return 'Array is Empty';
        }

        return this.helper(arr, 0, arr.length-1);
    }

    helper(arr: number[], start: number, end: number): number[]{
        
        if (start < end) {
            const pivotIndex = this.partition(arr, start, end);
            
            this.helper(arr, start, pivotIndex - 1);
            this.helper(arr, pivotIndex + 1, end);
        }
        return arr;
    }
    
    partition(arr: number[], start: number, end: number) : number {
        const pivot = arr[end];
        // return pivot;
        let index = start - 1;
        for (let i = start; i < end; i++){
            if (arr[i] < pivot) {
                index++;
                
                let temp = arr[index];
                arr[index] = arr[i];
                arr[i] = temp;
            }
        }

        index++;
        let temp = arr[index];
        arr[index] = arr[end];
        arr[end] = temp;

        return index;
    }

}