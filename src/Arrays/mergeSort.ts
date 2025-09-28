export default class MergeSort {

    mergeSort(arr: number[]): number[] | string {
        if (arr.length === 0) {
            return 'Array is Empty!!!!';
        }
        let mergeArray = this.helperMergeSort(arr, 0, arr.length - 1);
        return mergeArray;
    }

    helperMergeSort(arr: number[], start: number, end: number): number[] {
        if (start === end) return [arr[start]];

        let mid = Math.floor((start + end) / 2);

        let leftArray = this.helperMergeSort(arr, start, mid);
        let rightArray = this.helperMergeSort(arr, mid + 1, end);

        return this.mergeTwoArray(leftArray, rightArray);
    }

    mergeTwoArray(leftArray: number[], rightArray: number[]): number[] {
        let helperArray: number[] = [];
        let i = 0;
        let j = 0;

        while (i < leftArray.length && j < rightArray.length) {
            if (leftArray[i] < rightArray[j]) { 
                helperArray.push(leftArray[i]);
                i++;
            } else {
                helperArray.push(rightArray[j]);
                j++;
            }
        }

        while (i < leftArray.length) {
            helperArray.push(leftArray[i]);
            i++;
        }

        while (j < rightArray.length) {
            helperArray.push(rightArray[j]);
            j++;
        }

        return helperArray;
    }
    
}
