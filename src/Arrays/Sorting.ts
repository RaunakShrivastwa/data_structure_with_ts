export default class Bubble {

    BubbleSort(arr: number[]): number[] | string {
        if (arr.length === 0) {
            return 'Array is Empty!!!!'
        }

        let flag: boolean = false;
        for (let i = 0; i < arr.length; i++){
            for (let j = 0; j < arr.length - 1 - i; j++){
                if (arr[j] > arr[j + 1]) {
                    let temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                    flag = true;
                }
            }
            if (!flag) {
                return `Array Alredy Sorted ${arr}`
            }
        }

        return arr;

       
    }

    selectSort(arr: number[]): number[] | string{
        console.log("Select Sort");
        
        if (arr.length === 0) {
            return 'Array is Empty !!!!!1';
        }

        for (let i = 0; i < arr.length; i++){
            let minIndex = i;
            for (let j = i + 1; j < arr.length; j++){
                if (arr[minIndex] > arr[j]) {
                    minIndex = j;
                }
            }

            let temp = arr[i];
            arr[i] = arr[minIndex];
            arr[minIndex] = temp;
        }

        return arr;
    }

    insertionSort(arr: number[]): number[] | string{
        console.log("hello");
        
        if (arr.length === 0) {
            return 'Array is Empty!!'
        }
        for (let i = 1; i < arr.length; i++){
            let index = i;
            for (let j = i - 1; j >= 0; j--){
                if (arr[j] > arr[index]) {
                    let temp = arr[index];
                    arr[index] = arr[j];
                    arr[j] = temp;
                    index = j;

                }
            }
        }

        return arr;
    }
  
}

