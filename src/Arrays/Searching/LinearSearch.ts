export default class LinearSearch{
    binarySearch(arr: number[], target: number): number { 
       return  this.helper(arr, 0,arr.length,target);
    }
    helper(arr: number[], start: number, end: number, target: number) : number {
        if (start > end) return -1;
        if (arr[start] === target) return start;

        let mid = Math.floor((start + end) / 2);
        if (arr[mid] === target) return mid;
        
        if(arr[mid] < target){
            return this.helper(arr, mid + 1, end, target);
        } else {
            return this.helper(arr, start, mid - 1, target);
        }
    }
}